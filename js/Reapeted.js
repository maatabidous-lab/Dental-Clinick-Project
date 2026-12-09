'use state'
export let Regex = {
    id: /^(DOC)-\d{4}$/,
    NurseId: /^(NUR)-\d{4}$/,
    fullname: /^[a-zA-Z\u0600-\u06FF\s.]{3,40}$/,
    name: /^[a-zA-Z\u0600-\u06FF\s]{3,30}$/,
    specialty: /^[a-zA-Z\u0600-\u06FF\s&,\-]{3,50}$/,
    job: /^[a-zA-Z\u0600-\u06FF\s\-&]{3,50}$/,
    role: /^[a-zA-Z\u0600-\u06FF\s]{3,30}$/,
    days: /^[a-zA-Z\u0600-\u06FF\s,]{3,50}$/,
    phone: /^(01[0-2,5]{1}[0-9]{8})$/,
    age: /^(1[8-9]|[2-9][0-9])$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/,
    price: /^\d{2,5}$/,
    experience: /^\d{1,2}$/,
    TimeFrom: /^([01]\d|2[0-3]):[0-5]\d$/,
    TimeTo: /^([01]\d|2[0-3]):[0-5]\d$/,
    BookID: /^(CL)-\d{4}-\d{3}$/
};
export function Check_Validate(Inp, Reg) {
    let Is_Valid = Reg.test(Inp.value);
    Inp.classList.toggle('is-valid', Is_Valid);
    Inp.classList.toggle('is-invalid', !Is_Valid);
    if (Is_Valid === true) {
        return Inp.value;
    } else {
        return;
    }
}
// ============================= VARIABLES ========================================
// ======ADMINS===========
export let Admin_Vars = {
    // RECOVERY KEY MODAL
    InputrecoveryKey: document.getElementById('recoveryKeyInput'),
    BUTTONcheckRecovery: document.getElementById('checkRecoveryBtn'),
    // LOGIN GATE
    loginGateForm: document.getElementById('loginGate'),
    LoginEmailAdmin: document.getElementById('adminEmail'),
    LoginPassAdmin: document.getElementById('adminPass'),
    BUTTONCheckLogin: document.getElementById('unlockBtn'),
    // ADMIN MODAL
    AdminName: document.getElementById('AdminName'),
    AdminEmail: document.getElementById('AdminEmail'),
    AdminPassword: document.getElementById('AdminPassword'),
    BUTTONAdminAdd: document.getElementById('AdminCRTBtn'),
    // FORGET PASSWORD 
    recoveryEmail: document.getElementById('recoveryEmail'),
    newPass: document.getElementById('newPass'),
    confirmNewPass: document.getElementById('confirmNewPass'),
    stepNewPass: document.getElementById('stepNewPass'),
    stepCheckEmail: document.getElementById('stepCheckEmail'),
    BUTTONcheckEmail: document.getElementById('checkEmailBtn'),
    BUTTONUpdPass: document.getElementById('resetBtn'),
    // DOCTORS 
    doctorId: document.getElementById('dId'),
    doctorName: document.getElementById('dName'),
    doctorEmail: document.getElementById('dEmail'),
    doctorPassword: document.getElementById('dPass'),
    doctorKey: document.getElementById('dKey'),
    doctorPrice: document.getElementById('dPrice'),
    doctorExperience: document.getElementById('dExp'),
    doctorSpecealist: document.getElementById('dSpec'),
    doctorJob: document.getElementById('dJob'),
    doctorFrom: document.getElementById('dFrom'),
    doctorTo: document.getElementById('dTo'),
    doctorDays: document.getElementById('dDays'),
    doctorImage: document.getElementById('dPhoto'),
    doctorRole: document.getElementById('drole'),
    ButtonsaveDoctorBtn: document.getElementById('saveDoctorBtn'),
    GeneratorButton: document.getElementById('GenerateAccessKey'),
    // Nurse
    NurseId: document.getElementById('NurseId'),
    NurseName: document.getElementById('NurseName'),
    NurseEmail: document.getElementById('NurseEmail'),
    NursePassword: document.getElementById('NursePassword'),
    NurseDocId: document.getElementById('NurseDoctorId'),
    ButtonAddNurse: document.getElementById('NurseCRTBtn'),
    // DASHBOARD BODY 
    TotalUsers: document.getElementById('TotalUsers'),
    TotaLDoctors: document.getElementById('TotaLDoctors'),
    TotalComplains: document.getElementById('TotalComplains'),
    TotalAdmins: document.getElementById('TotalAdmins'),
    TotalNurses: document.getElementById('TotalNurses'),
    adminsBody: document.getElementById('adminsBody'),
    complainsBody: document.getElementById('complainsBody'),
    UsersBody: document.getElementById('UsersBody'),
    DoctorsBody: document.getElementById('DoctorsBody'),
    BUTTONLogOut: document.getElementById('LogOut'),
    NursesBody: document.getElementById('NursesBody'),
    // DELETE BOX
    deleteConfirmModal: document.getElementById('deleteConfirmModal'),
    deleteConfirmInput: document.getElementById('deleteConfirmInput'),
    confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
    Book_Search: document.getElementById('Book_Search'),
    // SEARCH BOX
    globalSearchInput: document.getElementById('globalSearchInput'),
    searchResults: document.getElementById('searchResults'),
    search_full: document.getElementById('Full'),
    search_empty: document.getElementById('Empty'),
    // FINISH MODAL
    Pay_Modal: document.getElementById('Pay_Modal'),
    Delete_Modal: document.getElementById('Delete_Modal'),
    Absence_Modal: document.getElementById('Absence_Modal'),
    PatientData_Pay: document.getElementById('PatientData_Pay'),
    PatientData_Delete: document.getElementById('PatientData_Delete'),
    PayOptions: document.getElementById('PayOptions'),
    deletePatient: document.getElementById('deletePatient'),
    Close_Delete_Btn: document.getElementById('Close_Delete_Btn'),
    Close_Pay_Btn: document.getElementById('Pay_Btn'),
    AbsenceOptions: document.getElementById('AbsenceOptions'),
    Reschedule_Modal: document.getElementById('Reschedule_Modal'),
    absenceBookingId: document.getElementById('absenceBookingId'),
    absenceNewDate: document.getElementById('absenceNewDate'),
    absenceNewTime: document.getElementById('absenceNewTime'),
    absenceBTN: document.getElementById('Confirm_Reschedule_Btn'),
    // ALL BACKUPS
    backupBtnAdmin: document.getElementById('backupBtnAdmin'),
    backupBtnNurses: document.getElementById('backupBtnNurses'),
    backupBtnPatients: document.getElementById('backupBtnPatients'),
    backupBtnDoctors: document.getElementById('backupBtnDoctors')
}
// =======LOGIN==========
export let logsVariable = {
    EmailLog: document.getElementById('EmailLog'),
    PassLog: document.getElementById('PassLog'),
    showpassBtn: document.getElementById('showpass'),
    ButtonLog: document.getElementById('ButtonLog'),
    AccessKey: document.getElementById('AccessKey'),
    ButtonAccess: document.getElementById('ButtonAccess'),
}
// =========FORGET PASSWORD=======
export let Forget_Vars = {
    // STEP1
    Step1: document.getElementById('step1'),
    resetEmail: document.getElementById('resetEmail'),
    sendCodeBtn: document.getElementById('sendCodeBtn'),
    // STEP2
    Step2: document.getElementById('step2'),
    code: document.getElementById('code'),
    timer: document.getElementById('timer'),
    recovery_code: document.getElementById('recovery_code'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    verifyCodeBtn: document.getElementById('verifyCodeBtn'),
    // STEP3
    Step3: document.getElementById('step3'),
    newPass: document.getElementById('newPass'),
    confirmPass: document.getElementById('confirmPass'),
    resetBtn: document.getElementById('resetBtn'),
    show: document.querySelectorAll('.show-btn'),
}
// ==========BOOK================
export let Book_Vars = {
    patientName: document.getElementById('patientName'),
    phone: document.getElementById('phone'),
    age: document.getElementById('age'),
    cBookingId: document.getElementById('cBookingId'),
    doctorSelect: document.getElementById('doctorSelect'),
    date: document.getElementById('date'),
    time: document.getElementById('time'),
    notes: document.getElementById('notes'),
    bookBtn: document.getElementById('bookBtn'),
}
// ============ PAYEMENT =======================
export let Pay_Vars = {
    // سيرش
    searchId: document.getElementById('searchId'),
    btnSearch: document.getElementById('btnSearch'),
    discountBox : document.getElementById('discountBox'),
     btnCancel : document.getElementById('btnCancel'),
     paidList : document.getElementById('paidList'),
    // كارت الحجز + الخصم - كله مع بعض
    discountBox: document.getElementById('discountBox'),
    resId: document.getElementById('resId'),
    resPaid: document.getElementById('resPaid'),
    resName: document.getElementById('resName'),
    resPhone: document.getElementById('resPhone'),
    resDoc: document.getElementById('resDoc'),
    resDate: document.getElementById('resDate'),
    resTime: document.getElementById('resTime'),
    resTotal: document.getElementById('resTotal'),
    origPrice: document.getElementById('origPrice'),
    discountVal: document.getElementById('discountVal'),
    finalPrice: document.getElementById('finalPrice'),
    promoInput: document.getElementById('promoInput'),
    btnPromo: document.getElementById('btnPromo'),
    btnPaid: document.getElementById('btnPaid'),

    // ليستة الاكواد
    btnAddPromo: document.getElementById('btnAddPromo'),
    promoList: document.getElementById('promoList'),
    resultBox: document.getElementById('resultBox'),
    totalMonthName : document.getElementById('totalMonthName'),
    totalAmount : document.getElementById('totalAmount'),
    // المودال
    promoModal: document.getElementById('promoModal'),
    btnClosePromoModal: document.getElementById('btnClosePromoModal'),
    newPromoCode: document.getElementById('newPromoCode'),
    newPromoPercent: document.getElementById('newPromoPercent'),
    newPromoReason: document.getElementById('newPromoReason'),
    btnSavePromo: document.getElementById('btnSavePromo'),
    btnDeletePaidMonth : document.getElementById('btnDeletePaidMonth'), 
    TakeBeckup : document.getElementById('TakeBeckup')
}
// ============= DOC DASHBOARD =================
export let docDash = {
    panelCard : document.getElementById('panelCard'),
    TimerCard : document.getElementById('TimerCard'),
    Phone : document.getElementById('Phone'),
    Today: document.getElementById('Today'),
    TotalPatient: document.getElementById('TotalPatient'),
    TotalRevenue: document.getElementById('TotalRevenue'),
    Satisfaction: document.getElementById('Satisfaction'),
    bookingsBody: document.getElementById('bookingsBody'),
    Name: document.getElementById('Name'),
    TheDiesese: document.getElementById('TheDiesese'),
    Time: document.getElementById('Time'),
    SeccionStart: document.getElementById('SeccionStart'),
    Timer : document.getElementById('Timer'),
}
// =============================== CLEARING ========================
export function clear_Admin_Data() {
    [Admin_Vars.AdminName, Admin_Vars.AdminEmail, Admin_Vars.AdminPassword,
    Admin_Vars.doctorDays, Admin_Vars.doctorEmail, Admin_Vars.doctorExperience,
    Admin_Vars.doctorFrom, Admin_Vars.doctorTo, Admin_Vars.doctorPassword,
    Admin_Vars.doctorPrice, Admin_Vars.doctorSpecealist, Admin_Vars.doctorKey,
    Admin_Vars.doctorName, Admin_Vars.doctorJob, Admin_Vars.doctorId, Admin_Vars.doctorRole
        , Admin_Vars.doctorImage, Admin_Vars.NursePassword, Admin_Vars.NurseEmail, Admin_Vars.NurseId,
    Admin_Vars.NurseName
    ].forEach((item) => {
        item.value = "";
    })
}
export function clear_Log_Data() {
    [logsVariable.EmailLog, logsVariable.PassLog].forEach((item) => {
        item.value = "";
    })
}
export function clear_Book_Data() {
    [Book_Vars.patientName, Book_Vars.phone, Book_Vars.age, Book_Vars.cBookingId, Book_Vars.doctorSelect,
    Book_Vars.date, Book_Vars.notes, Book_Vars.time].forEach((val) => {
        val.value = ""
    })
}
export function clear_Discount_Data() {
    [Pay_Vars.newPromoCode, Pay_Vars.newPromoPercent, Pay_Vars.newPromoReason].forEach((val) => {
        val.value = ''
    })
}


