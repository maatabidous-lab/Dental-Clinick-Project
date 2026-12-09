'use strict'
import { logsVariable, Check_Validate, Regex, clear_Log_Data } from '../js/Reapeted.js';
import { DBBooking, DBDoctors } from '../js/Databases.js'
document.addEventListener('DOMContentLoaded', (e) => {
    // =========================== BY ACCESS KEY ===================================
    async function Check_His_AccessKey(InpAccessKey) {
        console.log(InpAccessKey);
        try {
            let AccessKeyInp = await DBDoctors.Doctors.where('d_AccessKey').equals(InpAccessKey).first();
            if (AccessKeyInp) {
                window.location.href = "../html/DashBoard.html";
                localStorage.setItem('DoctorName', AccessKeyInp.d_fullname)
            } else {
                alert("This Key Not exisit");
            }
        } catch (error) {
            console.log(error.message)
        }
    }
    logsVariable.ButtonAccess.addEventListener('click', (e) => {
        e.preventDefault();
        Check_His_AccessKey(logsVariable.AccessKey.value)
    })
    // ========================== BY LOGIN =========================================
    async function Checking_Log(LogEmail, LogPass) {
        try {
            if (LogEmail && LogPass) {
                let Extract_Email_Doc = await DBDoctors.Doctors.where('d_email').equals(LogEmail).first();
                if (Extract_Email_Doc) {
                    let Extract_Doc_Salt = Extract_Email_Doc.d_salt;
                    let HashPass = CryptoJS.SHA256(LogPass + Extract_Doc_Salt).toString(CryptoJS.enc.Hex);
                    let Extract_Hash_Doc = await DBDoctors.Doctors.where('d_pass').equals(HashPass).first();
                    if (Extract_Hash_Doc) {
                        window.location.href = "../html/DashBoard.html";
                        localStorage.setItem('DoctorName', Extract_Email_Doc.d_fullname);
                        clear_Log_Data()
                    } else {
                        alert('Failed Login you forget your password use the Access Key or Change Pass')
                    }
                } 
            } else {
                alert('Enter All Fields')
            }
        } catch (error) {
            console.log(error)
        }
    }
    logsVariable.ButtonLog.addEventListener('click', (e) => {
        e.preventDefault();
        Checking_Log(Check_Validate(logsVariable.EmailLog, Regex.email), Check_Validate(logsVariable.PassLog, Regex.password));
    })
    // ========================== SHOW PASSWORD ====================================
    logsVariable.showpassBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logsVariable.PassLog.type = "text";
    })
})
