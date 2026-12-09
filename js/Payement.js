'use strict'
import { Pay_Vars, Check_Validate, Regex, clear_Discount_Data } from "../js/Reapeted.js";
import { DBBooking, DBDoctors, DBPayement } from "../js/Databases.js";
import { showAlert } from '../js/Alerts.js'
document.addEventListener('DOMContentLoaded', (e) => {
    let Key = "Poseidon-Clinick-2026-Secret-Key";
    async function Check_BookingID(BookId) {
        try {
            if (BookId) {
                let SearchBookID = await DBBooking.Book.where('BookingId').equals(BookId).first();
                let SearchDOCId = await DBDoctors.Doctors.where('d_id').equals(SearchBookID.Doc).first();
                let realName = CryptoJS.AES.decrypt(SearchBookID.Name, Key).toString(CryptoJS.enc.Utf8);
                let realPhone = CryptoJS.AES.decrypt(SearchBookID.Phone, Key).toString(CryptoJS.enc.Utf8);
                if (SearchBookID && SearchDOCId) {
                    localStorage.setItem('BookID', SearchBookID.BookingId)
                    Pay_Vars.resultBox.classList.remove('d-none');
                    Pay_Vars.discountBox.classList.remove('d-none');
                    Pay_Vars.resId.innerHTML = SearchBookID.BookingId;
                    SearchBookID.hepay === 0 ? Pay_Vars.resPaid.innerHTML = '❌ لسه مدفعش' : Pay_Vars.resPaid.innerHTML = ' ✅ دفع'
                    Pay_Vars.resName.innerHTML = realName;
                    Pay_Vars.resDoc.innerHTML = SearchDOCId.d_fullname;
                    Pay_Vars.resDate.innerHTML = SearchBookID.date;
                    Pay_Vars.resTime.innerHTML = SearchBookID.time;
                    Pay_Vars.resPhone.innerHTML = realPhone;
                    Pay_Vars.resTotal.innerHTML = SearchDOCId.d_price;
                } else {
                    showAlert('WARNING', 'المريض ده مش حاجز عندنا');
                }
            } else {
                showAlert('WARNING', 'تاكد من ان اي دي الحجز صحيح');
            }
        } catch (error) {
            console.log(error.message)
        }
    }
    async function discount() {
        let PromoCode = Pay_Vars.newPromoCode;
        let PromoPercent = Pay_Vars.newPromoPercent;
        let PromoReason = Pay_Vars.newPromoReason;
        if (PromoCode.value && PromoPercent.value && PromoReason.value) {
            await DBPayement.Pay.add({
                Coupon_Code_ID: PromoCode.value,
                Discount: PromoPercent.value,
                Why_Discount: PromoReason.value,
                Created_At: new Date(Date.now()).toLocaleString(),
            })
            showAlert('Congratulation', 'تم اضافة الكود بنجاح', 'success')
            clear_Discount_Data();
        } else {
            showAlert('WARNING', 'يرجي ادخال كامل البيانات ')
        }
    }
    async function Show_Coupons() {
        let Coupons = await DBPayement.Pay.toArray();
        let Mapping = Coupons.map((item) => {
            return `
            <div class="promo-item">
                <div>
                    <b>${item.Coupon_Code_ID}</b>
                    <small>${item.Why_Discount || 'بدون سبب'}</small>
                    <small style="color:#9a8bab; font-size:11px;">
                    ${new Date(Date.now()).toLocaleDateString('ar-EG')}</small>
                </div>
                <span class="promo-badge">${item.Discount}%</span>
                <button type="button" class="mini-del" onclick="DeleteCoupon('${item.Coupon_Code_ID}')">✕</button>
            </div>
`
        }).join('');
        Pay_Vars.promoList.innerHTML = Mapping;
    }
    async function Modified_Code() {
        try {
            let SearchCopun = await DBPayement.Pay.where('Coupon_Code_ID').equals(Pay_Vars.promoInput.value).first();
            let HasCoupon = await DBPayement.Amount.where('Coupon_Cod').equals(SearchCopun.Coupon_Code_ID).first();
            let SearchUserCopun = await DBBooking.Book.where('BookingId').equals(String(localStorage.getItem('BookID'))).first();
            let SearchDocPrice = await DBDoctors.Doctors.where('d_id').equals(SearchUserCopun.Doc).first();
            // شوفه الاول عنده كوبون ولا لا عشانالتحذير
            if (HasCoupon) {
                showAlert('WARNING', 'المريض ده عنده كوبون لسه واخده');
            } else {
                if (SearchCopun) {
                    let Discount = Number(SearchDocPrice.d_price) * (Number(SearchCopun.Discount) / 100);
                    let Price_AfterDiscount = Number(SearchDocPrice.d_price) - Discount;
                    Pay_Vars.discountVal.innerHTML = `- ${Discount.toFixed(1)} EGP`;
                    Pay_Vars.finalPrice.innerHTML = `${Price_AfterDiscount} EGP`;
                    Pay_Vars.origPrice.innerHTML = `${SearchDocPrice.d_price} EGP`;
                    showAlert('SUCCESS', `تم تطبيق خصم ${SearchCopun.Discount}% ✅`, 'success');
                    // عملنا جدول جديد احط فيه اسم الشخص اللي دفع و المبلغ اللي دفعه و الوقت و كود الخصم لو له
                    await DBPayement.Amount.add({
                        ID: SearchUserCopun.BookingId,
                        name: SearchUserCopun.Name,
                        amount: Price_AfterDiscount,
                        timePaid: new Date().toLocaleDateString(),
                        Coupon_Cod: SearchCopun.Coupon_Code_ID,
                    })
                } else {
                    showAlert('WARNING', ' لازم يكون فيه خصم الكوبون ده مش متسجل في قاعدة البيانات');
                }
            }
        } catch (error) {
            console.log(error.message)
        }
    }
    async function CancelBook() {
        showAlert('SUCCESS', 'تمام الحجز اتلغي جاري نقلك لصفحة الحجوزات', 'success');
        await DBBooking.Book.delete(String(localStorage.getItem('BookID')));
        setTimeout(() => {
            window.location.href = '../html/Booking.html';
        }, 2000);
    }
    async function HEPAY() {
        let Paid = await DBBooking.Book.update(String(localStorage.getItem('BookID')), {
            hepay: 1,
        })
        showAlert('SUCCESS', "تمام هو كده دفع خلاص", 'success');
        if (Paid) {
            Pay_Vars.resultBox.classList.add('d-none');
            Pay_Vars.discountBox.classList.add('d-none');
        }
    }
    async function AllPay() {
        let ArrOfPaid = await DBPayement.Amount.toArray();
        if (ArrOfPaid.length > 0) {
            let Mapping = ArrOfPaid.map((User) => {
                let DateTime = User.timePaid.split('/');
                let Month = DateTime.at(0);
                let Day = DateTime.at(1);
                let Year = DateTime.at(2);
                let months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
                let realName = CryptoJS.AES.decrypt(User.name, Key).toString(CryptoJS.enc.Utf8);
                return `
                        <tr>
                            <td><b>${User.ID}</b></td>
                            <td>${realName}</td>
                            <td><b style="color:#6a0dad;">${User.amount} EGP</b></td>
                            <td>${User.Coupon_Cod || 'كودك اتلغى'}</td>
                            <td>
                                <div class="date-cell">
                                    <span class="day-num">${Day} <b>${months[Month - 1]}</b></span>
                                    <span class="year">${Year}</span>
                                </div>
                            </td>
                            
                        </tr>
                `
            }).join('');
            let ReducedTotal = ArrOfPaid.reduce((acc, curr) => {
                return acc + curr.amount;
            }, 0)
            Pay_Vars.totalAmount.innerHTML = ReducedTotal;
            Pay_Vars.paidList.innerHTML = Mapping;
        } else {
            Pay_Vars.paidList.innerHTML = `
                        <tr>
                            <td colspan="5" style="text-align:center; color:#999;">لسه محدش دفع</td>
                        </tr>
            `
        }
    }
    async function Clear_Table() {
        await DBPayement.Amount.clear()
        showAlert('SCCESSEE', 'تم الحذف بنجاح','success');
    }
    AllPay();
    Show_Coupons();
    Pay_Vars.btnSavePromo.addEventListener('click', (e) => {
        discount();
    })
    Pay_Vars.btnSearch.addEventListener('click', (e) => {
        Check_BookingID(Check_Validate(Pay_Vars.searchId, Regex.BookID));
    })
    Pay_Vars.btnAddPromo.addEventListener('click', (e) => {
        Pay_Vars.promoModal.classList.remove('d-none');
    })
    Pay_Vars.btnClosePromoModal.addEventListener('click', (e) => {
        Pay_Vars.promoModal.classList.add('d-none');
    })
    Pay_Vars.btnPromo.addEventListener('click', (e) => {
        Modified_Code()
    })
    Pay_Vars.btnPaid.addEventListener('click', (e) => {
        HEPAY()
    })
    Pay_Vars.btnCancel.addEventListener('click', (e) => {
        CancelBook();
    })
    window.DeleteCoupon = async function (CopID) {
        await DBPayement.Pay.delete(CopID)
    }
    Pay_Vars.btnDeletePaidMonth.addEventListener('click', (e) => {
        Clear_Table();
    })
    Pay_Vars.TakeBeckup.addEventListener('click', (e) => {
        window.print()
    })


})