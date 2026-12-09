'use strict'
import { DBDoctors } from '../js/Databases.js'
document.addEventListener('DOMContentLoaded', () => {
    let HomeVariable = {
        Container_Doctors: document.getElementById('doctors-grid'),
    }
    async function Mapping_Doc() {
        let DBDoctor = await DBDoctors.Doctors.toArray()
        try {
            let Mapping = DBDoctor.map((value) => {
                let UrlLink = URL.createObjectURL(value.d_image)
                return `
                      <div class="doctor-card mb-2">
                    <div class="doctor-top">
                        <img src="${UrlLink}"  alt=${value.d_specialty}>
                        <div>
                            <h3>${value.d_fullname}</h3>
                            <small>${value.d_specialty}</small>
                        </div>
                    </div>

                    <div class="doctor-meta">
                        <div class="meta-item">
                            <span class="meta-icon">⭐</span>
                         <span><b>${value.d_experience} Years</b> Experience</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-icon">🕒</span>
                            <span><b> Available From : ${value.d_from} to : ${value.d_to}</b></span>
                            <span><b> Available Days is : ${value.d_days}</b></span>
                        </div>
                        <div class="meta-item role">
                            <span class="meta-icon">💼</span>
                            <span>${value.d_job}</span>
                        </div>
                    </div>

                    <div class="doctor-pricing">
                        <span class="new-price">${value.d_price}EGP</span>
                    </div>
                <a href = ../html/Booking.html class="btn-poseidon w-100" data-id=${value.d_id}>Book Now</a>
                </div>       
                 `
            }).join('')
            HomeVariable.Container_Doctors.innerHTML = Mapping

        } catch (error) {
            alert('Oops! Something went wrong', error.message, 'error')
            return [];
        }
    }
    Mapping_Doc()
})
