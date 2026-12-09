import { DBDoctors, DBBooking } from '../js/Databases.js'
import { Check_Validate, Forget_Vars, Regex } from '../js/Reapeted.js'
import { Enter_Data_In_All_Fields, Email_Not_Found } from "../js/Alerts.js";

document.addEventListener('DOMContentLoaded', (e) => {
    let Saved_ID = "";
    let Saved_Role = "";
    let Timer = 180;
    let TimeDecrease = setInterval(() => {
        Timer = Timer - 1;
        let minutes = Math.floor(Timer / 60);
        let seconds = Timer % 60;
        Forget_Vars.timer.innerHTML = `0${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
        if (Timer <= 0) {
            clearInterval(TimeDecrease); // وقف التايمر
            Forget_Vars.timer.innerHTML = "00:00";
            Forget_Vars.recovery_code.innerHTML = "الوقت المحدد لك انتهى";
            Forget_Vars.copyCodeBtn.classList.add('d-none');
        }
    }, 1000);
    // المفروض اقارن عدد الثواني دلوقتي بعدد الثواني في الاكسبايري لو اقل تمام اكبر خلاص وقتك خلص الفكرة بتاعتي اكودai
    let expireTime = Date.now() + (180 * 1000);
    let TimeNow = Date.now();

    const realCode = Math.floor(100000 + Math.random() * 900000).toString();
    function FromStep1_ToStep2() {
        Forget_Vars.Step1.classList.add('d-none');
        Forget_Vars.Step2.classList.remove('d-none');
        // الايميل صح زود الريكافوري كود علطول و تبدا العداد
        Forget_Vars.recovery_code.innerHTML = realCode;
    }
    function FromStep2_ToStep3() {
        Forget_Vars.Step2.classList.add('d-none');
        Forget_Vars.Step3.classList.remove('d-none');
    }

    async function Forget_Pass_Part1(ForgetEmail) {
        try {
            if (ForgetEmail) {
                let Extract_Email_Doc = await DBDoctors.Doctors.where('d_email').equals(ForgetEmail).first();
                if (Extract_Email_Doc) {
                    Saved_ID = Extract_Email_Doc.d_id;
                    Saved_Role = "doctor";
                    FromStep1_ToStep2();
                } else {
                    Email_Not_Found();
                }
            } else {
                Enter_Data_In_All_Fields();
            }
        } catch (error) {
            console.log(error)
        }
    }
    async function Forget_Pass_Part2(CodeInp) {
        if (CodeInp === String(realCode) && TimeNow < expireTime) {
            FromStep2_ToStep3();
        } else {
            alert('Sorry Your Time end')
        }
    }
    async function Forget_Pass_Part3(Pass, ConfirmPass) {
        try {
            if (Pass && ConfirmPass && Pass === ConfirmPass) {
                let NewSalt = CryptoJS.lib.WordArray.random(16).toString();
                let NewHash = CryptoJS.SHA256(Pass + NewSalt).toString(CryptoJS.enc.Hex);
                if (Saved_Role === 'doctor') {
                    await DBDoctors.Doctors.update(Saved_ID, {
                        d_pass: NewHash,
                        d_salt: NewSalt,
                    })
                    alert('We Update Your Password Doctor');
                } 
            } else {
                alert('check carefully')
            }
        } catch (error) {
            console.log(error)
        }
    }

    Forget_Vars.sendCodeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        Forget_Pass_Part1(Check_Validate(Forget_Vars.resetEmail, Regex.email))
    })
    Forget_Vars.copyCodeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(Number(Forget_Vars.recovery_code.innerHTML));
    })
    Forget_Vars.verifyCodeBtn.addEventListener('click', (e) => {
        Forget_Pass_Part2(Forget_Vars.code.value);
    })
    Forget_Vars.resetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        Forget_Pass_Part3(Check_Validate(Forget_Vars.newPass, Regex.password), Check_Validate(Forget_Vars.confirmPass, Regex.password))
    })
    Forget_Vars.show.forEach((Val) => {
        Val.addEventListener('click', (e) => {
            if (Forget_Vars.newPass.type === 'password' || Forget_Vars.confirmPass.type === 'password') {
                Forget_Vars.newPass.type = 'text';
                Forget_Vars.confirmPass.type = 'text';
            }
        })
    })

})
