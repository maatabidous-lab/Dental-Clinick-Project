// export function Success_Loin_Super_Admin() {

//   Swal.fire({

//     icon: 'success',

//     title: 'Welcome Back, Captain 🌊',

//     text: 'Login Successful',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Start Your Journey',

//     showConfirmButton: true,

//     iconColor: '#00d4a6',

//     customClass: {

//       popup: 'poseidon-popup',

//       title: 'poseidon-title',

//       confirmButton: 'poseidon-btn'

//     }

//   })

// }
// export function Failed_Loin_Super_Admin() {

//   Swal.fire({

//     icon: 'error',

//     title: 'Wrong Password 🔒',

//     text: 'Check your password or use AnotherPass',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Try Again',

//     iconColor: '#fb7185'

//   });

// }
// export function Email_Not_Found() {

//   Swal.fire({

//     icon: 'warning',

//     title: 'Email Not Found 📧',

//     text: 'This email is not registered',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Check Email',

//     iconColor: '#fbbf24'

//   });

// }
// export function Success_Reset_Password() {

//   Swal.fire({

//     icon: 'success',

//     title: 'Password Reset ✅',

//     text: 'You can login now with new password',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     iconColor: '#00d4a6'

//   });

// }
// export function weAdd_Admin_InDB() {

//   Swal.fire({

//     icon: 'success',

//     title: 'Admin Added 👑',

//     text: 'New admin has been added to Poseidon Tide',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Great 🌊',

//     iconColor: '#00d4a6',

//   });

// }
// export function Admin_Deleted() {

//   Swal.fire({

//     icon: 'info',

//     title: 'Admin Deleted 🗑️',

//     text: 'Admin removed from system',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     iconColor: '#2dd4bf'

//   });

// }
// export function WeAddDoctor_INDB() {

//   Swal.fire({

//     icon: 'success',

//     title: 'Doctor Added 👑',

//     text: 'Doctor has been added to Poseidon Tide',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Great 🌊',

//     iconColor: '#00d4a6',

//   });

// }
// export function WeAddNurse_INDB() {

//   Swal.fire({

//     icon: 'success',

//     title: 'Nurse Added 🩺',

//     text: 'Nurse has been added to Poseidon Tide',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Great 🌊',

//     iconColor: '#00d4a6',

//   });

// }
// export function Enter_Data_In_All_Fields() {

//   Swal.fire({

//     icon: 'warning',

//     title: 'Missing Data ⚠️',

//     text: 'Please enter data in all fields',

//     background: '#042f2e',

//     color: '#ecfdf5',

//     confirmButtonColor: '#00d4a6',

//     confirmButtonText: 'Okay',

//     iconColor: '#fbbf24'

//   });

// }
// export function showAlert(title, text, icon = 'error') {

//   Swal.fire({

//     title: title,

//     text: text,

//     icon: icon,

//     confirmButtonText: 'تمام',

//     confirmButtonColor: '#8b5cf6',

//     background: '#f5f0ff',

//     color: '#2e1065',

//     didOpen: (popup) => {

//       popup.style.border = '2px solid #8b5cf6';

//       popup.style.borderRadius = '20px';

//     }

//   });

// }


const POSEIDON_BASE_ALERT = {
  background: '#eefaf9',
  color: '#0b253a',
  confirmButtonColor: '#25b8b4',
  cancelButtonColor: '#647e91',
  customClass: {
    popup: 'poseidon-calm-popup',
    title: 'poseidon-calm-title',
    htmlContainer: 'poseidon-calm-text',
    confirmButton: 'poseidon-calm-btn'
  }
};

export function Success_Loin_Super_Admin() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'success',
    title: 'أهلاً بك مجدداً 🌊',
    text: 'تم تسجيل الدخول بنجاح إلى لوحة التحكم',
    confirmButtonText: 'متابعة',
    iconColor: '#25b8b4'
  });
}

export function Failed_Loin_Super_Admin() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'error',
    title: 'كلمة المرور غير صحيحة 🔒',
    text: 'تحقق من كلمة المرور أو جرّب استعادة الحساب',
    confirmButtonText: 'إعادة المحاولة',
    iconColor: '#e11d48'
  });
}

export function Email_Not_Found() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'warning',
    title: 'البريد الإلكتروني غير مسجل 📧',
    text: 'لم يتم العثور على حساب بهذا البريد الإلكتروني',
    confirmButtonText: 'مراجعة البريد',
    iconColor: '#d97706'
  });
}

export function Success_Reset_Password() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'success',
    title: 'تم تحديث كلمة المرور ✅',
    text: 'يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة',
    confirmButtonText: 'حسناً',
    iconColor: '#25b8b4'
  });
}

export function weAdd_Admin_InDB() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'success',
    title: 'تمت إضافة الأدمن 👑',
    text: 'تم تسجيل حساب الأدمن الجديد بنجاح',
    confirmButtonText: 'تم',
    iconColor: '#25b8b4'
  });
}

export function Admin_Deleted() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'info',
    title: 'تم حذف الأدمن 🗑️',
    text: 'تمت إزالة الحساب من النظام',
    confirmButtonText: 'موافق',
    iconColor: '#154c79'
  });
}

export function WeAddDoctor_INDB() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'success',
    title: 'تمت إضافة الطبيب 🦷',
    text: 'تم حفظ بيانات الطبيب بنجاح في النظام',
    confirmButtonText: 'تم',
    iconColor: '#25b8b4'
  });
}

export function Enter_Data_In_All_Fields() {
  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    icon: 'warning',
    title: 'بيانات ناقصة ⚠️',
    text: 'يرجى استكمال جميع الحقول المطلوبة أولاً',
    confirmButtonText: 'حسناً',
    iconColor: '#d97706'
  });
}

export function showAlert(title, text, icon = 'info') {
  const iconColors = {
    success: '#25b8b4',
    error: '#e11d48',
    warning: '#d97706',
    info: '#154c79'
  };

  Swal.fire({
    ...POSEIDON_BASE_ALERT,
    title,
    text,
    icon,
    confirmButtonText: 'تمام',
    iconColor: iconColors[icon] || '#154c79'
  });
}