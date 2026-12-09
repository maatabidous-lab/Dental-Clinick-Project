'use strict'
import {
    Success_Loin_Super_Admin, Success_Reset_Password, Failed_Loin_Super_Admin, Email_Not_Found,
    weAdd_Admin_InDB, Admin_Deleted, WeAddDoctor_INDB
} from "../js/Alerts.js";
import { DBDoctors, DBBooking } from "../js/Databases.js";
import { Regex, Check_Validate, Admin_Vars, clear_Admin_Data } from "../js/Reapeted.js";
document.addEventListener('DOMContentLoaded', () => {
    // ======================================= RECOVERY KEY MODAL ======================================
    function Check_Recovery(RecoveryKeyInput) {
        if (RecoveryKeyInput === 'POSEIDON-ROOT-2#26-ADMIN' || RecoveryKeyInput === 'POSEIDON-ROOT-2%27-ADMIN') {
            Admin_Vars.loginGateForm.classList.add('d-none');
        } else {
            alert('This Recovery key isnot true')
        }
    }
    Admin_Vars.BUTTONcheckRecovery.addEventListener('click', (e) => {
        e.preventDefault();
        Check_Recovery(Admin_Vars.InputrecoveryKey.value.trim());
    })
    Admin_Vars.BUTTONLogOut.addEventListener('click', (e) => {
        e.preventDefault();
        Admin_Vars.loginGateForm.classList.remove('d-none');
    })
    // ===================================== ADDING ADMINS ===============================================
    async function Add_Admins_ToDB(NameAdmin, EmailAdmin, PasswordAdmin) {
        if (NameAdmin && EmailAdmin && PasswordAdmin) {
            const Salt = CryptoJS.lib.WordArray.random(16).toString();
            const hash = CryptoJS.SHA256(PasswordAdmin + Salt).toString(CryptoJS.enc.Hex);
            await DBDoctors.admin_Log.add({
                Adm_id: 'ADM-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
                Adm_Name: NameAdmin,
                Adm_email: EmailAdmin,
                Adm_pass: hash,
                Adm_salt: Salt,
                Adm_Role: 'Admin',
                Adm_Time: new Date(Date.now()).toLocaleString()
            })
            weAdd_Admin_InDB();
            clear_Admin_Data();
        }
    }
    Admin_Vars.BUTTONAdminAdd.addEventListener('click', (e) => {
        e.preventDefault();
        Add_Admins_ToDB(Check_Validate(Admin_Vars.AdminName, Regex.name),
            Check_Validate(Admin_Vars.AdminEmail, Regex.email), Check_Validate(Admin_Vars.AdminPassword, Regex.password))
    })
    // ============================================ LOGIN LOGIC =======================================
    async function Check_Login(LoginEmail, LoginPassword) {
        if (LoginEmail && LoginPassword) {
            let Email_Search = await DBDoctors.admin_Log.where('Adm_email').equals(LoginEmail).first();
            if (Email_Search) {
                let Extract_Salt = Email_Search.Adm_salt;
                let Hash_Pass = CryptoJS.SHA256(LoginPassword + Extract_Salt).toString(CryptoJS.enc.Hex);
                let Password_Search = await DBDoctors.admin_Log.where('Adm_pass').equals(Hash_Pass).first();
                if (Password_Search) {
                    Admin_Vars.loginGateForm.classList.add('d-none');
                    Success_Loin_Super_Admin();
                } else {
                    Failed_Loin_Super_Admin();
                }
            } else {
                Email_Not_Found();
            }
        }
    }
    Admin_Vars.BUTTONCheckLogin.addEventListener('click', (e) => {
        e.preventDefault();
        Check_Login(Check_Validate(Admin_Vars.LoginEmailAdmin, Regex.email), Check_Validate(Admin_Vars.LoginPassAdmin, Regex.password))
    })
    // ===================================== FORGET PASSWORD ========================================
    async function Forget_PassWord(Email, password, ConfirmPass) {
        if (Email) {
            let Search_Email_InDB = await DBDoctors.admin_Log.where('Adm_email').equals(Email).first();
            if (Search_Email_InDB) {
                Admin_Vars.stepCheckEmail.classList.add('d-none');
                Admin_Vars.stepNewPass.classList.remove('d-none');
                if (password && ConfirmPass && password === ConfirmPass) {
                    const Salt = CryptoJS.lib.WordArray.random(16).toString();
                    const hash = CryptoJS.SHA256(password + Salt).toString(CryptoJS.enc.Hex);
                    let Updated_Pass = await DBDoctors.admin_Log.update(Search_Email_InDB.Adm_id, {
                        Adm_salt: Salt,
                        Adm_pass: hash,
                        Adm_Time: new Date(Date.now()).toLocaleString(),
                    })
                    Success_Reset_Password()
                }
            } else {
                alert('Email not found')
            }
        }
    }
    Admin_Vars.BUTTONcheckEmail.addEventListener('click', (e) => {
        e.preventDefault();
        Forget_PassWord(Check_Validate(Admin_Vars.recoveryEmail, Regex.email)
            , Check_Validate(Admin_Vars.newPass, Regex.password), Check_Validate(Admin_Vars.confirmNewPass, Regex.password))
    })
    Admin_Vars.BUTTONUpdPass.addEventListener('click', (e) => {
        e.preventDefault();
        Forget_PassWord(Check_Validate(Admin_Vars.recoveryEmail, Regex.email)
            , Check_Validate(Admin_Vars.newPass, Regex.password), Check_Validate(Admin_Vars.confirmNewPass, Regex.password))
    })
    // ================================== DASHBAORD ADMIN =========================================== 
    // ===================== ADD DOCTORS==================================
    Admin_Vars.GeneratorButton.addEventListener('click', (e) => {
        let AccessKey = Math.random().toString(36).substring(2, 9).toUpperCase();
        Admin_Vars.doctorKey.value = `TIDE-${AccessKey}`;
    })
    async function Add_Doctor(Id, fullname, specialty, job, price, experience, from, to, days, pass, email) {
        try {
            if (Id && fullname && specialty && job && price && experience && from && to && days && pass && email) {
                const DocSalt = CryptoJS.lib.WordArray.random(16).toString();
                const DocHash = CryptoJS.SHA256(pass + DocSalt).toString(CryptoJS.enc.Hex);
                const AccessKey = Admin_Vars.doctorKey.value;
                const image = Admin_Vars.doctorImage?.files[0];
                let MinituesFrom = from.split(':').reduce((acc, curr) => {
                    return Number(acc) * 60 + Number(curr)
                })
                let MinituesTo = to.split(':').reduce((acc, curr) => {
                    return Number(acc) * 60 + Number(curr)
                })
                let periodFrom = (MinituesFrom / 60) >= 12 ? 'PM' : 'AM';
                let periodTo = (MinituesTo / 60) >= 12 ? 'PM' : 'AM';
                if (MinituesFrom < MinituesTo && image) {
                    await DBDoctors.Doctors.add({
                        d_id: Id,
                        d_fullname: fullname,
                        d_specialty: specialty,
                        d_job: job,
                        d_price: price,
                        d_experience: experience,
                        d_days: days.split(','),
                        d_email: email,
                        d_salt: DocSalt,
                        d_pass: DocHash,
                        d_Role: 'doctor',
                        d_AccessKey: AccessKey,
                        d_from: `${from} _ ${periodFrom}`,
                        d_to: `${to} _ ${periodTo}`,
                        d_image: image,
                    })
                    WeAddDoctor_INDB();
                    clear_Admin_Data();
                } else {
                    alert('Put image')
                }
            } else {
                alert('Enter All Fields');
            }
        } catch (error) {
            console.log(error)
        }
    }
    Admin_Vars.ButtonsaveDoctorBtn.addEventListener('click', (e) => {
        e.preventDefault();
        Add_Doctor(
            Check_Validate(Admin_Vars.doctorId, Regex.id),
            Check_Validate(Admin_Vars.doctorName, Regex.name),
            Check_Validate(Admin_Vars.doctorSpecealist, Regex.specialty),
            Check_Validate(Admin_Vars.doctorJob, Regex.job),
            Check_Validate(Admin_Vars.doctorPrice, Regex.price),
            Check_Validate(Admin_Vars.doctorExperience, Regex.experience),
            Check_Validate(Admin_Vars.doctorFrom, Regex.TimeFrom),
            Check_Validate(Admin_Vars.doctorTo, Regex.TimeTo),
            Check_Validate(Admin_Vars.doctorDays, Regex.days),
            Check_Validate(Admin_Vars.doctorPassword, Regex.password),
            Check_Validate(Admin_Vars.doctorEmail, Regex.email)
        )
    })
    // ===================== MAPPING DATA ARRAY ==========================
    // +++++++++++++++ DASHBOARD CARD ++++++++++++++++++++++++++++++++++++
    async function DASHBAORD_Card(UsersBook, Doctors, Admins) {
        try {
            Admin_Vars.TotalUsers.innerHTML = (await UsersBook.toArray()).length;
            Admin_Vars.TotaLDoctors.innerHTML = (await Doctors.toArray()).length;
            Admin_Vars.TotalAdmins.innerHTML = (await Admins.toArray()).length;
            return {
                'UserBook': (await UsersBook.toArray()),
                'Doctors': (await Doctors.toArray()),
                'Admins': (await Admins.toArray()),
            }
        } catch (error) {
            console.log(error)
        }
    }
    DASHBAORD_Card(DBBooking.Book, DBDoctors.Doctors, DBDoctors.admin_Log)
    // +++++++++++++++ DOCTORS CARD ACTIONS ++++++++++++++++++++++++++++++++++++++  
    // COPY BUTTON
    window.CopyBtnDoctor = async function (ID) {
        let DoctorData = await DBDoctors.Doctors.where('d_id').equals(ID).first();
        navigator.clipboard.writeText(DoctorData.d_AccessKey);
        if (navigator.clipboard.writeText(DoctorData.d_AccessKey)) {
            alert('Copied Successfuly')
        } else {
            alert('OOPS')
        }
    }
    // UPDATE BUTTON DOCTOR , NURSE , ADMIN
    window.EDITBtn = async function (ID) {
        // انا صاحب فكرة تبني زرار جوا الابدات و الكود ai
        let UpdateButton = document.createElement('button');
        UpdateButton.className = 'btn-update';
        UpdateButton.innerHTML = '<i class="bi bi-arrow-repeat"></i> Update Now';
        UpdateButton.style.display = 'none';
        let adminModalCard = document.querySelector('#addAdmin .modal-card');
        let doctorModalCard = document.querySelector('#addDoctor .modal-card');
        UpdateButton.style.display = 'flex';
        let DoctorData = await DBDoctors.Doctors.where('d_id').equals(ID).first();
        if (DoctorData) {
            doctorModalCard.appendChild(UpdateButton);
            Admin_Vars.ButtonsaveDoctorBtn.classList.add('d-none');
            document.getElementById('addDoctor').classList.add('d-flex');
            Admin_Vars.doctorName.value = DoctorData.d_fullname;
            Admin_Vars.doctorEmail.value = DoctorData.d_email;
            Admin_Vars.doctorPrice.value = DoctorData.d_price;
            Admin_Vars.doctorExperience.value = DoctorData.d_experience;
            Admin_Vars.doctorSpecealist.value = DoctorData.d_specialty;
            Admin_Vars.doctorJob.value = DoctorData.d_job;
            Admin_Vars.doctorDays.value = DoctorData.d_days;
            Admin_Vars.doctorKey.value = DoctorData.d_AccessKey;
            Admin_Vars.doctorPassword.readOnly = "true";
            Admin_Vars.doctorId.value = DoctorData.d_id;
            Admin_Vars.doctorTo.innerHTML = Number(DoctorData.d_to.split('_').at(0));
            Admin_Vars.doctorFrom.innerHTML = Number(DoctorData.d_from.split('_').at(0));
        }
        else {
            let AdminData = await DBDoctors.admin_Log.where('Adm_id').equals(ID).first();
            if (AdminData) {
                adminModalCard.appendChild(UpdateButton);
                Admin_Vars.BUTTONAdminAdd.classList.add('d-none');
                document.getElementById('addAdmin').classList.add('d-flex');
                Admin_Vars.AdminName.value = AdminData.Adm_Name;
                Admin_Vars.AdminEmail.value = AdminData.Adm_email;
                Admin_Vars.AdminPassword.readOnly = 'true';
            }
        }
        async function Part2Update() {
            if (DoctorData) {
                let MinituesFrom = Admin_Vars.doctorFrom.value.split(':').reduce((acc, curr) => {
                    return Number(acc) * 60 + Number(curr)
                })
                let MinituesTo = Admin_Vars.doctorTo.value.split(':').reduce((acc, curr) => {
                    return Number(acc) * 60 + Number(curr)
                })
                let periodFrom = (MinituesFrom / 60) >= 12 ? 'PM' : 'AM';
                let periodTo = (MinituesTo / 60) >= 12 ? 'PM' : 'AM';
                await DBDoctors.Doctors.update(DoctorData.d_id, {
                    d_fullname: Admin_Vars.doctorName.value,
                    d_email: Admin_Vars.doctorEmail.value,
                    d_specialty: Admin_Vars.doctorSpecealist.value,
                    d_job: Admin_Vars.doctorJob.value,
                    d_price: Admin_Vars.doctorPrice.value,
                    d_experience: Admin_Vars.doctorExperience.value,
                    d_days: (Admin_Vars.doctorDays.value).split(','),
                    d_Role: 'doctor',
                    d_AccessKey: Admin_Vars.doctorKey.value,
                    d_id: Admin_Vars.doctorId.value,
                    d_image: DoctorData.d_image,
                    d_salt: DoctorData.d_salt,
                    d_pass: DoctorData.d_pass,
                    d_from: `${Admin_Vars.doctorFrom.value} _ ${periodFrom}`,
                    d_to: `${Admin_Vars.doctorTo.value} _ ${periodTo}`,
                })

            } else if (AdminData) {
                await DBDoctors.admin_Log.update(AdminData.Adm_id, {
                    Adm_Name: Admin_Vars.AdminName.value,
                    Adm_email: Admin_Vars.AdminEmail.value,
                })

            }
            // اظهر رسالة النجاح
            let toast = document.getElementById('updateToast');
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
                document.getElementById('addDoctor').classList.add('d-none');
                document.getElementById('addAdmin').classList.add('d-none');
            }, 1000);
        }
        UpdateButton.addEventListener('click', (e) => {
            e.preventDefault()
            Part2Update();
        })
    }
    // DELETE BUTTON ADMIN , NURSE
    window.DELETEBtn = async function (ID) {
        Admin_Vars.deleteConfirmModal.classList.add('d-flex');
        Admin_Vars.deleteConfirmInput.addEventListener('input', (e) => {
            if (Admin_Vars.deleteConfirmInput.value.trim() === 'delete') {
                Admin_Vars.confirmDeleteBtn.disabled = false;
                Admin_Vars.confirmDeleteBtn.addEventListener('click', async (e) => {
                    let AdminData = await DBDoctors.admin_Log.where('Adm_id').equals(ID).first();
                    if (AdminData) {
                        await DBDoctors.admin_Log.delete(AdminData.Adm_id);
                        alert('we delete it to you');
                        Admin_Vars.deleteConfirmModal.classList.add('d-none');
                    }
                })
            } 
        })
    }
    // SEARCH BUTTON ADMIN , NURSE , DOCTOR 
    async function Search(Inp) {
        if (Inp) {
            Admin_Vars.search_empty.classList.add('d-none');
            Admin_Vars.search_full.classList.remove('d-none');

            let Doctor_Search = await DBDoctors.Doctors.where('d_fullname').startsWithIgnoreCase(Inp).toArray();
            let Admin_Search = await DBDoctors.admin_Log.where('Adm_Name').startsWithIgnoreCase(Inp).toArray();

            if (Doctor_Search.length === 0 && Nurse_Search.length === 0 && Admin_Search.length === 0) {
                Admin_Vars.search_full.innerHTML = `
                <div class="search-empty">
                    <span>😕</span>
                    <p>No results for "${Inp}"</p>
                </div>`;
                return;
            }

            let html = '';

            // ===== DOCTORS =====
            // الحقول المتاحة: d_id, d_fullname, d_specialty, d_job, d_price, d_experience, d_from, d_to, d_image, d_days, d_Role, d_email
            if (Doctor_Search.length > 0) {
                html += `<div class="search-group-title">👨‍⚕️ Doctors</div>`;
                html += Doctor_Search.map(d => `
                <div class="search-item">
                    <div class="item-icon">${d.d_image ? `<img src="${URL.createObjectURL(d.d_image)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : '🩺'}</div>
                    <div class="item-info">
                        <p class="item-name">${d.d_fullname}</p>
                        <p class="item-sub">${d.d_specialty || ''} • ${d.d_job || ''}</p>
                        <p class="item-sub">${d.d_email || ''} • ${d.d_price || ''} EGP • ${d.d_experience || ''} yrs exp</p>
                        <p class="item-sub">🕒 ${d.d_from || ''} - ${d.d_to || ''} • 📅 ${d.d_days || ''}</p>
                    </div>
                    <span class="item-badge">${d.d_Role || 'Doctor'}</span>
                </div>
            `).join('');
            }

            // ===== ADMINS =====
            // الحقول المتاحة: Adm_id, Adm_Name, Adm_email, Adm_Role, Adm_Time
            if (Admin_Search.length > 0) {
                html += `<div class="search-group-title">🛡️ Admins</div>`;
                html += Admin_Search.map(a => `
                <div class="search-item">
                    <div class="item-icon">👤</div>
                    <div class="item-info">
                        <p class="item-name">${a.Adm_Name}</p>
                        <p class="item-sub">${a.Adm_email || ''}</p>
                        <p class="item-sub">${a.Adm_Time || ''}</p>
                    </div>
                    <span class="item-badge">${a.Adm_Role || 'Admin'}</span>
                </div>
            `).join('');
            }

            Admin_Vars.search_full.innerHTML = html;

        } else {
            Admin_Vars.search_empty.classList.remove('d-none');
            Admin_Vars.search_full.classList.add('d-none');
            Admin_Vars.search_full.innerHTML = '';
        }
    }
    Admin_Vars.globalSearchInput.addEventListener('input', (e) => {
        Search(e.target.value.trim());
    });
    // =============== DOCTOR CARD ===========================================
    async function DOCtor_DashBoard() {
        try {
            let DoctorArray = (await DASHBAORD_Card(DBBooking.Book, DBDoctors.Doctors, DBDoctors.admin_Log)).Doctors;
            let MappingDoc = DoctorArray.map((DOC) => {
                let ImageLink = URL.createObjectURL(DOC.d_image);
                return `
                                    <tr>
                                        <td><span class="id">${DOC.d_id}</span></td>
                                        <td>
                                            <div class="user-cell"><b>${DOC.d_fullname}</b><small>${DOC.d_specialty}</small>
                                            </div>
                                        </td>
                                        <td><span class="pill spec">${DOC.d_specialty}</span></td>
                                        <td>${DOC.d_job}</td>
                                        <td><span class="price">${DOC.d_price} <small>EGP</small></span></td>
                                        <td><span class="exp">${DOC.d_experience}y</span></td>
                                        <td>
                                            <div class="days"><span>${DOC.d_days}</span></div>
                                        </td>
                                        <td><span class="time">${DOC.d_from} - ${DOC.d_to}</span></td> 
                                        <td>
                                        <span class="email-cell">${DOC.d_email}</span>
                                        </td>
                                        <td>
                                            <div class="key-cell">
                                           <span class="access-key" title="${DOC.d_AccessKey}">${DOC.d_AccessKey}</span>
                                           <button id="clipboard"  type="button" class="copy-btn" onclick=CopyBtnDoctor('${DOC.d_id}') title="Copy Key">
                                             <i class="bi bi-clipboard"></i>
                                         </button>
                                         </div>
                                         </td>
                                         <td>
                                            <div class="user-cell">
                                                <img src="${ImageLink}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;">
                                                <b>${DOC.d_fullname}</b>
                                            </div>
                                            </td>                                         
                                         <td>
                                            <div class="action-modern">
                                                <button type="button" class="icon-btn edit" onclick=EDITBtn('${DOC.d_id}') title="Edit Doctor">
                                                    <i class="bi bi-pencil-square"></i>
                                                </button>
                                            </div>
                                        </td>
                                     </tr>          
            `
            }).join('');
            Admin_Vars.DoctorsBody.innerHTML = MappingDoc;
        } catch (error) {
            console.log(error.message)
        }
    }
    DOCtor_DashBoard()
    // +++++++++++++++ ADMIN CARD ++++++++++++++++++++++++++++++++++++++
    async function ADMIN_dashboard() {
        try {
            let AdminArray = (await DASHBAORD_Card(DBBooking.Book, DBDoctors.Doctors, DBDoctors.admin_Log)).Admins;
            let MappingADM = AdminArray.map((ADM) => {
                return `
                <tr>
                    <td><span class="id">${ADM.Adm_id}</span></td>
                    <td><b>${ADM.Adm_Name}</b></td>
                    <td><span class="email-cell">${ADM.Adm_email}</span></td>
                    <td><span class="pill admin-role">${ADM.Adm_Role}</span></td>
                    <td><span class="time">${ADM.Adm_Time}</span></td>
                    <td>
                        <div class="action-modern">
                            <button type="button" class="icon-btn edit" onclick=EDITBtn('${ADM.Adm_id}') title="Edit Admin">
                                <i class="bi bi-pencil-square"></i>
                            </button>
                            <button type="button" class="icon-btn delete" onclick=DELETEBtn('${ADM.Adm_id}') title="Delete Admin">
                                <i class="bi bi-trash3"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `
            }).join('');
            Admin_Vars.adminsBody.innerHTML = MappingADM
        } catch (error) {
            console.log(error)
        }
    }
    ADMIN_dashboard();
    // +++++++++++++++ BOOKING CARD ++++++++++++++++++++++++++++++++++++++
    // هذا المفتاح مهم جدا لان انا بفك تشفير الاسم و الموبايل و النوت بيه 
    let Key = "Poseidon-Clinick-2026-Secret-Key";
    // SEARCH BOOKING
    async function Search_Book(Book) {
        let Search_Booking = await DBBooking.Book.where('BookingId').startsWithIgnoreCase(String(Book)).toArray();
        if (Search_Booking.length > 0) {
            let User_Book = { 'UserBook': Search_Booking };
            BOOKING_dashboard(User_Book);
        } else {
            BOOKING_dashboard(DASHBAORD_Card(DBBooking.Book, DBDoctors.Doctors, DBDoctors.admin_Log));
        }
    }
    // ABSENCE BOOKING
    window.Absence = async function (ID) {
        Admin_Vars.Absence_Modal.classList.remove('d-none');
        async function Abs(e) {
            if (e.target.value === 'present') {
                let Upd = await DBBooking.Book.update(ID, {
                    statues_absense: 0,
                })
                if (Upd) {
                    alert('المريض حضر تمام')
                    window.location.href = '../html/Admin.html'
                }
            } else if (e.target.value === 'absent') {
                let Upd = await DBBooking.Book.update(ID, {
                    statues_absense: 1,
                })
                if (Upd) {
                    alert('خلاص هو اتعدل في الداتا بيز انه غايب غيرله الميعاد ')
                    Admin_Vars.Reschedule_Modal.classList.remove('d-none');
                }
            }
        }
        Admin_Vars.AbsenceOptions.addEventListener('click', Abs)
    }
    // PAY BOOKING
    window.Pay = async function (ID) {
        Admin_Vars.Pay_Modal.classList.remove('d-none');
        let PatientData = await DBBooking.Book.where('BookingId').equals(ID).first();
        let realName = CryptoJS.AES.decrypt(PatientData.Name, Key).toString(CryptoJS.enc.Utf8);
        Admin_Vars.PatientData_Pay.innerHTML = realName;
        async function Pay_Now(e) {
            if (e.target.value === 'paid') {
                let UpdPay = await DBBooking.Book.update(ID, {
                    hepay: 1
                })
                if (UpdPay) {
                    alert('تمام هو دفع شيله من الداتا بيز لو خلص')
                }
            } else if (e.target.value === 'notpaid') {
                window.location.href = '../html/Payement.html';
                await DBBooking.Book.update(ID, {
                    hepay: 0
                })
            }
        }
        Admin_Vars.PayOptions.addEventListener('change', Pay_Now);
    }
    // FINISH BOOKING
    window.Finish = async function (ID) {
        Admin_Vars.Delete_Modal.classList.remove('d-none');
        let PatientData = await DBBooking.Book.where('BookingId').equals(ID).first();
        let realName = CryptoJS.AES.decrypt(PatientData.Name, Key).toString(CryptoJS.enc.Utf8);
        Admin_Vars.PatientData_Delete.innerHTML = realName;
        async function Delete() {
            if (Admin_Vars.deletePatient.value === 'delcase' || Admin_Vars.deletePatient.value === 'delCase') {
                await DBBooking.Book.delete(ID);
                if (await DBBooking.Book.delete(ID)) {
                    alert('تم الحذف بنجاح')
                } else {
                    alert('حدث خطا ما اعد تحميل الصفحة')
                }
            }
        }
        Admin_Vars.deletePatient.addEventListener('input', Delete)
    }
    // RESHEDUALE ABSENCE
    async function Reschedule(Id) {
        let Date_Now = {
            Year: new Date().getFullYear(),
            DayInMonth: new Date().getDate(),
            month: (new Date().getMonth()) + 1,
        }
        if (Id, Admin_Vars.absenceNewTime.value, Admin_Vars.absenceNewDate.value) {
            let BookId = await DBBooking.Book.where('BookingId').equals(Id);
            if (BookId) {
                let DateBook = {
                    Year_Book: Number(Admin_Vars.absenceNewDate.value.split('-').at(0)),
                    Month_Book: Number(Admin_Vars.absenceNewDate.value.split('-').at(1)),
                    Day_Book: Number(Admin_Vars.absenceNewDate.value.split('-').at(2)),
                }
                if ((DateBook.Year_Book >= Date_Now.Year) && (DateBook.Month_Book >= Date_Now.month) && (DateBook.Day_Book >= Date_Now.DayInMonth)) {
                    let BookBefore = await DBBooking.Book.where('time').equals(Admin_Vars.absenceNewTime.value).first();
                    if (BookBefore) {
                        alert(`الوقت ده محجوز اختار وقت تاني`)
                    } else {
                        let UpdTime = DBBooking.Book.update(Id, {
                            time: Admin_Vars.absenceNewTime.value,
                            date: Admin_Vars.absenceNewDate.value,
                        })
                        if (UpdTime) {
                            alert('التعديل تم بنجاح')
                            window.location.href = '../html/Admin.html';
                        }
                    }
                }
                else {
                    alert('هههههههههه انت بتحجز قبل اليوم الحالي المفروض تحجز بعده')
                }
            } else {
                alert('Wrong BookId Enter The correct');
            }
        } else {
            alert('دخل البيانات كامة عشان يحصل تعديل')
        }

    }
    // SHOW PATIENTS DASHBOARD
    async function BOOKING_dashboard(ArrOfBook) {
        try {
            let UserArray = await ArrOfBook;
            let Data = UserArray.UserBook;
            let MappingUsers = Data.map((user) => {
                let realName = CryptoJS.AES.decrypt(user.Name, Key).toString(CryptoJS.enc.Utf8);
                let realPhone = CryptoJS.AES.decrypt(user.Phone, Key).toString(CryptoJS.enc.Utf8);
                let realNote = CryptoJS.AES.decrypt(user.note, Key).toString(CryptoJS.enc.Utf8);
                return `
                            <tr>
                            <td><span class="id">${user.BookingId}</span></td>
                            <td>
                                <div class="user-cell"><b>${realName}</b><small>${realPhone}</small></div>
                            </td>
                            <td>${user.Age}</td>
                            <td>${user.Doc}</td>
                            <td>${user.date}</td>
                            <td><span class="time">${user.time}</span></td>
                            <td><span class="note ${!realNote ? 'empty' : ''}">${realNote || 'No note'}</span></td>
                            <td>
                        <div class="status-group">
                            <button type="button" 
                                    class="status-btn finish ${user.statue_finish === 1 ? 'active' : ''}"
                                    onclick="Finish('${user.BookingId}')">
                                ${user.statue_finish === 1 ? '✓ خلص ✓' : 'خلص جلسته'}
                            </button>
                            <button type="button" 
                                class="status-btn absence ${user.statues_absense == 1 ? 'active' : ''}"
                                onclick="Absence('${user.BookingId}')">
                            ${user.statues_absense == 1 ? 'غاب' : 'حضر'}
                        </button>
                            <button type="button" 
                                class="status-btn pay ${user.hepay == 1 ? 'active' : ''}"
                                onclick="Pay('${user.BookingId}')">
                            ${user.hepay == 1 ? ' دفع ' : ' لسة مدفعش '}
                        </button>
                        </div>
                            </td>
                        </tr>`

            }).join('');
            Admin_Vars.UsersBody.innerHTML = MappingUsers;
        }
        catch (error) {
            console.log(error)
        }
    }
    BOOKING_dashboard(DASHBAORD_Card(DBBooking.Book, DBDoctors.Doctors, DBDoctors.admin_Log));
    Admin_Vars.Book_Search.addEventListener('input', () => {
        Search_Book(Check_Validate(Admin_Vars.Book_Search, Regex.BookID))
    })
    Admin_Vars.Close_Delete_Btn.addEventListener('click', (e) => {
        Admin_Vars.Delete_Modal.classList.add('d-none');
    })
    Admin_Vars.Close_Pay_Btn.addEventListener('click', (e) => {
        Admin_Vars.Pay_Modal.classList.add('d-none');
    })
    Admin_Vars.absenceBTN.addEventListener('click', (e) => {
        Reschedule(Check_Validate(Admin_Vars.absenceBookingId, Regex.BookID))
    })
    // ===========================BACKUPS BUTTONS =====================================================
    // انا فكرت الفكرة و خدت الكود و ذاكرته من الai
    async function Get_Backup(Table) {
        try {
            // csv
            const DataTable = await Table.toArray();
            const ws = XLSX.utils.json_to_sheet(DataTable);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'DataTableBackup');
            XLSX.writeFile(wb, 'DataTable-backup.xlsx');
            // json
            const blob = new Blob([JSON.stringify(DataTable, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `backup-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(a.href);

        } catch (error) {
            console.log(error.message)
        }
    }
    Admin_Vars.backupBtnAdmin.addEventListener('click', (e) => {
        e.preventDefault();
        Get_Backup(DBDoctors.admin_Log)
    })
    Admin_Vars.backupBtnDoctors.addEventListener('click', (e) => {
        e.preventDefault();
        Get_Backup(DBDoctors.Doctors)
    })
    Admin_Vars.backupBtnPatients.addEventListener('click', (e) => {
        e.preventDefault();
        Get_Backup(DBBooking.Book)
    })
    // ==================================================================

    // ai
    // ===== 1. التبديل بين أقسام لوحة التحكم =====
    const navLinks = document.querySelectorAll('.side-nav a[href^="#view-"]');
    const views = document.querySelectorAll(".views .view");

    function activateView(viewId) {
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${viewId}`);
        });

        views.forEach((view) => {
            view.classList.toggle("d-none", view.id !== viewId);
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href").replace("#", "");
            if (document.getElementById(targetId)) {
                e.preventDefault();
                activateView(targetId);
                window.location.hash = targetId;
            }
        });
    });

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && document.getElementById(initialHash)) {
        activateView(initialHash);
    } else {
        activateView("view-dash");
    }

    // ===== 2. بوابة الدخول وتسجيل الخروج =====
    const loginGate = document.getElementById("loginGate");
    const unlockBtn = document.getElementById("unlockBtn");
    const logoutBtns = document.querySelectorAll("#LogOut");
    const adminEmailInput = document.getElementById("adminEmail");
    const adminPassInput = document.getElementById("adminPass");
    const nameOfAdminEl = document.getElementById("NameOfAdmin");

    function unlockDashboard(adminName = "") {
        if (loginGate) loginGate.classList.add("d-none");
        if (nameOfAdminEl && adminName) nameOfAdminEl.textContent = adminName;
        localStorage.setItem("poseidon_unlocked", "1");
        if (adminName) localStorage.setItem("poseidon_admin_name", adminName);
    }

    function lockDashboard() {
        if (loginGate) loginGate.classList.remove("d-none");
        localStorage.removeItem("poseidon_unlocked");
        localStorage.removeItem("poseidon_admin_name");
        if (adminPassInput) adminPassInput.value = "";
    }

    if (localStorage.getItem("poseidon_unlocked") === "1") {
        unlockDashboard(localStorage.getItem("poseidon_admin_name") || "");
    }

    if (unlockBtn) {
        unlockBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            const email = adminEmailInput?.value.trim().toLowerCase() || "";
            const pass = adminPassInput?.value || "";

            if (!email || !pass) {
                showAlert("بيانات ناقصة ⚠️", "أدخل البريد الإلكتروني وكلمة المرور أولاً", "warning");
                return;
            }

            const adminRecord = await DBDoctors.admin_Log.where("Adm_email").equals(email).first();
            if (!adminRecord) {
                Email_Not_Found();
                return;
            }

            const hashedAttempt = CryptoJS.SHA256(pass + adminRecord.Adm_salt).toString(CryptoJS.enc.Hex);
            if (hashedAttempt === adminRecord.Adm_pass) {
                unlockDashboard(adminRecord.Adm_Name);
                Success_Loin_Super_Admin();
            } else {
                Failed_Loin_Super_Admin();
            }
        });
    }

    logoutBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            lockDashboard();
        });
    });

    // ===== 3. نافذة نسيت كلمة المرور =====
    const forgotLink = document.getElementById("forgotLink");
    const forgotModal = document.getElementById("forgotModal");
    const closeForgot = document.getElementById("closeForgot");
    const stepCheckEmail = document.getElementById("stepCheckEmail");
    const stepNewPass = document.getElementById("stepNewPass");
    const checkEmailBtn = document.getElementById("checkEmailBtn");
    const resetBtn = document.getElementById("resetBtn");
    const recoveryEmailInput = document.getElementById("recoveryEmail");
    const newPassInput = document.getElementById("newPass");
    const confirmNewPassInput = document.getElementById("confirmNewPass");

    let verifiedAdminRecord = null;

    function resetForgotSteps() {
        verifiedAdminRecord = null;
        if (stepCheckEmail) stepCheckEmail.classList.remove("d-none");
        if (stepNewPass) stepNewPass.classList.add("d-none");
        if (newPassInput) newPassInput.value = "";
        if (confirmNewPassInput) confirmNewPassInput.value = "";
    }

    function openForgotModal(e) {
        if (e) e.preventDefault();
        resetForgotSteps();
        if (forgotModal) {
            forgotModal.classList.remove("d-none");
            forgotModal.classList.add("open");
            window.location.hash = "forgotModal";
        }
    }

    function closeForgotModal(e) {
        if (e) e.preventDefault();
        if (forgotModal) {
            forgotModal.classList.remove("open");
            forgotModal.classList.add("d-none");
        }
        if (window.location.hash === "#forgotModal") {
            history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        resetForgotSteps();
    }

    if (forgotLink) forgotLink.addEventListener("click", openForgotModal);
    if (closeForgot) closeForgot.addEventListener("click", closeForgotModal);
    if (forgotModal) {
        forgotModal.addEventListener("click", (e) => {
            if (e.target === forgotModal) closeForgotModal(e);
        });
    }

    if (checkEmailBtn) {
        checkEmailBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            const email = recoveryEmailInput?.value.trim().toLowerCase() || "";
            if (!email) {
                showAlert("تنبيه ⚠️", "اكتب البريد الإلكتروني أولاً", "warning");
                return;
            }

            const found = await DBDoctors.admin_Log.where("Adm_email").equals(email).first();
            if (!found) {
                Email_Not_Found();
                return;
            }

            verifiedAdminRecord = found;
            stepCheckEmail?.classList.add("d-none");
            stepNewPass?.classList.remove("d-none");
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            const pass = newPassInput?.value || "";
            const confirmPass = confirmNewPassInput?.value || "";

            if (!verifiedAdminRecord) {
                showAlert("تنبيه ⚠️", "تحقق من البريد الإلكتروني أولاً", "warning");
                return;
            }

            if (pass.length < 6) {
                showAlert("كلمة مرور ضعيفة ⚠️", "يجب ألا تقل كلمة المرور عن 6 أحرف", "warning");
                return;
            }

            if (pass !== confirmPass) {
                showAlert("غير متطابقة ❌", "كلمتا المرور غير متطابقتين", "error");
                return;
            }

            const newSalt = CryptoJS.lib.WordArray.random(16).toString();
            const newHash = CryptoJS.SHA256(pass + newSalt).toString(CryptoJS.enc.Hex);

            await DBDoctors.admin_Log.update(verifiedAdminRecord.Adm_id, {
                Adm_salt: newSalt,
                Adm_pass: newHash,
                Adm_Time: new Date().toLocaleString("ar-EG")
            });

            Success_Reset_Password();
            setTimeout(() => closeForgotModal(), 1000);
        });
    }

    // ===== 4. التركيز التلقائي على حقل البحث عند فتح نافذة البحث =====
    const searchTriggers = document.querySelectorAll('a[href="#searchModal"]');
    const globalSearchInput = document.getElementById("globalSearchInput");

    searchTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            setTimeout(() => {
                globalSearchInput?.focus();
            }, 50);
        });
    });

    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            window.location.hash = "searchModal";
            setTimeout(() => {
                globalSearchInput?.focus();
            }, 50);
        }
    });













})