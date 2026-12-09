'use strict'
import { DBBooking, DBDoctors } from "../js/Databases.js";
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    let Welcome_Vars = {
        showId: document.getElementById('showId'),
        showDoc: document.getElementById('showDoc'),
        showDate: document.getElementById('showDate'),
        showTime: document.getElementById('showTime'),
        ButtonBook: document.getElementById('ButtonBook'),
        ButtonDelete: document.getElementById('ButtonDelete'),
        ButtonPdf: document.getElementById('ButtonPDF'),
        BookID: localStorage.getItem('PatientID'),
    }
    async function Book_Card() {
        try {
            let DataOfPatient = await DBBooking.Book.where('BookingId').equals(Welcome_Vars.BookID).first();
            Welcome_Vars.showId.innerHTML = DataOfPatient.BookingId;
            Welcome_Vars.showTime.innerHTML = DataOfPatient.time;
            Welcome_Vars.showDate.innerHTML = DataOfPatient.date;
            let PatientDoctor = await DBDoctors.Doctors.where('d_id').equals(DataOfPatient.Doc).first()
            Welcome_Vars.showDoc.innerHTML = PatientDoctor.d_fullname;
        } catch (error) {
            console.log(error)
        }
    }
    Book_Card();
    async function Delete_Book() {
        ButtonDelete.addEventListener('click', async () => {
            const ok = confirm("متأكد عايز تلغي الحجز؟ مش هتقدر ترجعه تاني");
            if (!ok) return;
            try {
                await DBBooking.Book.delete(Welcome_Vars.BookID);
                localStorage.removeItem("PatientID");
                alert("تم إلغاء الحجز بنجاح");
                window.location.href = "../html/Home.html";
            } catch (err) {
                console.error(err);
                alert("حصل مشكلة وانت بتلغي، حاول تاني");
            }
        });
    }
    // ===========================Button===============================
    Welcome_Vars.ButtonBook.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = `../html/booking.html`;
    });
    Welcome_Vars.ButtonPdf.addEventListener('click', (e) => {
        e.preventDefault();
        window.print();
    });
    Welcome_Vars.ButtonDelete.addEventListener('click', (e) => {
        e.preventDefault()
        Delete_Book()
    });
})
