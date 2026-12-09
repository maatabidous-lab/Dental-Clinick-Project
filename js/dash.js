'use strict'
import { docDash } from '../js/Reapeted.js';
import { DBBooking, DBPayement, DBDoctors } from '../js/Databases.js';
document.addEventListener('DOMContentLoaded', (e) => {
    let Months = {
        1: "January",
        2: "February",
        3: "March",
        4: "April",
        5: "May",
        6: "June",
        7: "July",
        8: "August",
        9: "September",
        10: "October",
        11: "November",
        12: "December"
    };
    let date = new Date();
    let year = date.getFullYear();
    let Month = date.getMonth() + 1;
    let day = date.getDate();
    docDash.Today.innerHTML = `📅 Today • ${day} ${Months[Month]} ${year}`;
    let Key = "Poseidon-Clinick-2026-Secret-Key";
    window.view = async function (Id, RealName, RealNote, RealPhone, time) {
        console.log(Id)
        docDash.Name.innerHTML = RealName;
        docDash.TheDiesese.innerHTML = RealNote;
        docDash.Phone.innerHTML = RealPhone;
        docDash.Time.innerHTML = time;

        // من الاي اي و مش فاهمها ههههههههههه
        let seconds = 30 * 60;
        let timerInterval = null;
        docDash.SeccionStart.addEventListener('click', (e) => {
            docDash.TimerCard.classList.remove('d-none');
            docDash.panelCard.classList.add('d-none');
            clearInterval(timerInterval);
            seconds = 0.3 * 60;
            docDash.Timer.innerText = '1:00';
            timerInterval = setInterval(async () => {
                seconds--;
                let m = Math.floor(seconds / 60).toString().padStart(2, '0');
                let s = (seconds % 60).toString().padStart(2, '0');
                docDash.Timer.innerText = `${m}:${s}`;
                if (seconds <= 0) {
                    clearInterval(timerInterval);
                    await DBBooking.Book.update(Id, {
                        statue_finish: 1,
                    })
                    docDash.TimerCard.classList.add('d-none');
                    docDash.panelCard.classList.remove('d-none');
                }
            }, 1000);
        });
    }
    async function Doctor_Dash() {
        let DoctorID = await DBDoctors.Doctors.where('d_fullname').equals(localStorage.getItem('DoctorName')).first();
        let Booking_With_Doc = await DBBooking.Book.where('Doc').equals(DoctorID.d_id).toArray();
        let Mapping_Patients = Booking_With_Doc.map((user) => {
            let d1 = new Date();
            let d2 = new Date(user.date);
            let sameFullDate = d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
            // هنا بقى بتشوف لو هما اللي حاجزين ميعادهم هو ميعاد اليوم او النهاردة تمام
            if (sameFullDate) {
                console.log('Same : ', sameFullDate);
                let realName = CryptoJS.AES.decrypt(user.Name, Key).toString(CryptoJS.enc.Utf8);
                let realPhone = CryptoJS.AES.decrypt(user.Phone, Key).toString(CryptoJS.enc.Utf8);
                let realNote = CryptoJS.AES.decrypt(user.note, Key).toString(CryptoJS.enc.Utf8);
                return `
                    <tr>
                        <td>
                            <div class="patient">
                                <img src="https://i.pravatar.cc/40?img=1" alt=${realName}>
                                <div><b>${realName}</b><small>${realPhone}• ${user.Age}y</small></div>
                            </div>
                        </td>
                        <td>${user.time}</td>
                        <td><span class="tag">${realNote}</span></td>
                     <!-- مخي قفل هنا في الابسينس فخليت الاي يكتبلي الكود وانا فهمته -->
            <!-- Absense -->
            ${(user.statue_absense === 1) ?
                        `<td><span class="status cancel">Absent ❌</span></td>` :
                        `<td><span class="status ok">Present ✅</span></td>`
                    }

            <!-- Status -->
            ${(user.statue_absense === 1) ?
                        `<td><span class="status cancel">No Show</span></td>` :
                        (user.statue_finish === 1) ?
                            `<td><span class="status ok">Done</span></td>` :
                            `<td><span class="status pending">Pending</span></td>`
                    }
                        <td><button class="btn-small" onclick="view('${user.BookingId}' , '${realName}' , '${realNote}' 
                        , '${realPhone}' , '${user.time}')">View</button></td>

                    </tr>
            `
            } else {
                console.log("Not Same : ", sameFullDate);
            }

        }).join('');
        docDash.bookingsBody.innerHTML = Mapping_Patients
    }
    Doctor_Dash()

})
