export let DBDoctors = new Dexie('DoctorDB');
DBDoctors.version(1).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email',
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
})
DBDoctors.version(2).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email', 
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
    Nurses: 'n_id,n_fullName,n_Password,n_salt,n_email,n_DoctorId,n_Role',
});
DBDoctors.version(3).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email', 
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
    Nurses: 'n_id,n_fullName,n_Password,n_salt,n_email,n_DoctorId,n_Role',
});
DBDoctors.version(4).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email', 
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
});
DBDoctors.version(5).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email', 
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
});
DBDoctors.version(6).stores({
    Doctors: 'd_id,d_fullname,d_specialty,d_job,d_price,d_experience,d_from,d_to,d_image,d_days,d_Role,d_pass,d_salt,d_AccessKey,d_email', 
    admin_Log: 'Adm_id,Adm_Name,Adm_email,Adm_pass,Adm_salt,Adm_Role,Adm_Time',
    Nurses : null
});
export let DBBooking = new Dexie('BookDB');
DBBooking.version(1).stores({
    Book: 'BookingId,Name,Phone,Age,dep,Doc,date,time,note,statue_finish,statues_absense',
})
DBBooking.version(2).stores({
    Book: 'BookingId,Name,Phone,Age,dep,Doc,date,time,note,statue_finish,statues_absense,hepay',
});
DBBooking.version(3).stores({
    Book: 'BookingId,Name,Phone,Age,Doc,date,time,note,statue_finish,statues_absense,hepay',
});
DBBooking.version(4).stores({
    Book: 'BookingId,Name,Phone,Age,Doc,date,time,note,statue_finish,statues_absense,hepay,pricePatient',
});
DBBooking.version(5).stores({
    Book: 'BookingId,Name,Phone,Age,Doc,date,time,note,statue_finish,statues_absense,hepay',
});
export let DBPayement = new Dexie('PayDB');
DBPayement.version(1).stores({
    Pay : 'Coupon_Code_ID,Discount,Why_Discount,Created_At,pricePatient',
})
DBPayement.version(2).stores({
    Pay : 'Coupon_Code_ID,Discount,Why_Discount,Created_At,pricePatient',
    Amount : 'ID,amount,name,timePaid,Coupon_Cod',
})
