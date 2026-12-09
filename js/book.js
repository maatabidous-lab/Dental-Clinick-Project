'use strict'
import { DBBooking, DBDoctors } from "../js/Databases.js";
import { Book_Vars, Check_Validate, Regex, clear_Book_Data } from '../js/Reapeted.js'
import { Enter_Data_In_All_Fields, showAlert } from "../js/Alerts.js";
document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Doctor ده بيعتمد على عدد الدكاترة اللي متخزنين في الداتابيز بدل مااقعد استنى لحد اما الادمن يدخل الدكتور في السيستم و يرجع يجيبلي البرنامج احطله الدكاترة
    async function Dynamin_Doc() {
        try {
            let DoctorsDB = await DBDoctors.Doctors.toArray();
            let MappingArr = DoctorsDB.map((Item) => {
                return `
                <option value="${Item.d_id}">🦷 Dr. ${Item.d_fullname} : ${Item.d_job} - ${Item.d_price}EGP - ${Item.d_days} - ${Item.d_from} to ${Item.d_to}</option>
                 `
            }).join('');
            Book_Vars.doctorSelect.innerHTML = MappingArr;
        } catch (error) {
            console.log(error)
        }
    }
    Dynamin_Doc();
    // ===========================================================
    let Key = "Poseidon-Clinick-2026-Secret-Key";
    let Date_Now = {
        Year: new Date().getFullYear(),
        DayInMonth: new Date().getDate(),
        month: (new Date().getMonth()) + 1,
    }

    async function Take_The_Book(patient_name, patient_age, patient_phone, patient_note, Booking_ID) {
        // تشفير
        let encryptedName = CryptoJS.AES.encrypt(patient_name, Key).toString();
        let encryptedPhone = CryptoJS.AES.encrypt(patient_phone, Key).toString();
        let encryptedNotes = CryptoJS.AES.encrypt(patient_note, Key).toString();
        //  جربتها في فاير فوكس و مايكروسوفت و افاست سيكيور
        let DateBook = {
            Year_Book: Number(Book_Vars.date.value.split('-').at(0)),
            Month_Book: Number(Book_Vars.date.value.split('-').at(1)),
            Day_Book: Number(Book_Vars.date.value.split('-').at(2)),
        }
        // مهمة جدا خليك فاكرها
        let bookDate = new Date(DateBook.Year_Book, DateBook.Month_Book - 1, DateBook.Day_Book);
        let todayDate = new Date(Date_Now.Year, Date_Now.month - 1, Date_Now.DayInMonth);

        try {
            if (patient_age && patient_name && patient_note && patient_phone && Booking_ID && Book_Vars.doctorSelect.value && Book_Vars.time.value) {
                    if (bookDate >= todayDate) {
                        let BookBefore = await DBBooking.Book.where('time').equals(Book_Vars.time.value).first();
                        let BookId = await DBBooking.Book.where('BookingId').equals(Booking_ID).first();
                        if (BookBefore) {
                            alert(`الوقت ده محجوز اختار وقت تاني`)
                        } else {
                            if (BookId) {
                                alert(`Write another BookID like this CL-4 numbers-3 numbers`);
                            } else {
                                await DBBooking.Book.add({
                                    BookingId: Booking_ID,
                                    Name: encryptedName,
                                    Phone: encryptedPhone,
                                    Age: patient_age,
                                    Doc: Book_Vars.doctorSelect.value,
                                    date: Book_Vars.date.value,
                                    time: Book_Vars.time.value,
                                    note: encryptedNotes,
                                    statue_finish: 0,
                                    statues_absense: 0,
                                    hepay: 0,
                                })
                                // من خلاله هقدر اجيب كل حاجة عن المريض
                                localStorage.setItem('PatientID', Booking_ID);
                                window.location.href = "../html/Welcome.html";
                                clear_Book_Data();
                            }
                        }
                    } else {
                        showAlert(
                            `يجب مراعاة ان الوقت الذي تختاره بعد اليوم الحالي`
                        )
                    }
            } else {
                Enter_Data_In_All_Fields()
            }
        } catch (error) {
            console.log(error)
        }
    }
    Book_Vars.bookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        Take_The_Book(Check_Validate(Book_Vars.patientName, Regex.fullname)
            , Check_Validate(Book_Vars.age, Regex.age), Check_Validate(Book_Vars.phone, Regex.phone),
            Check_Validate(Book_Vars.notes, Regex.name), Check_Validate(Book_Vars.cBookingId, Regex.BookID)
        )
    })
})