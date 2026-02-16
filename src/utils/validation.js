/**
 * التحقق من صحة بيانات المريض
 * @param {Object} data - بيانات المريض
 * @returns {Object} - { isValid: boolean, errors: {} }
 */
export const validatePatientData = (data) => {
  const errors = {};

  // التحقق من الاسم
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'الاسم يجب أن يكون حرفين على الأقل';
  } else if (data.name.trim().length > 50) {
    errors.name = 'الاسم يجب ألا يتجاوز 50 حرفاً';
  } else if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(data.name)) {
    errors.name = 'الاسم يجب أن يحتوي على حروف فقط';
  }

  // التحقق من رقم الهاتف
  const phoneRegex = /^(09|9)[0-9]{8}$/;
  if (!data.phone) {
    errors.phone = 'رقم الهاتف مطلوب';
  } else if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
    errors.phone = 'رقم الهاتف يجب أن يكون 10 أرقام ويبدأ بـ 09';
  }

  // التحقق من التاريخ
  if (!data.appointmentDate) {
    errors.appointmentDate = 'يجب تحديد تاريخ الحجز';
  } else {
    const appointmentDate = new Date(data.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (appointmentDate < today) {
      errors.appointmentDate = 'التاريخ لا يمكن أن يكون في الماضي';
    }
    
    const oneYearFromNow = new Date();
    oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);
    if (appointmentDate > oneYearFromNow) {
      errors.appointmentDate = 'التاريخ لا يمكن أن يكون بعد سنة من الآن';
    }
  }

  // التحقق من نوع الحجز
  const validTypes = ['scheduled', 'walkin', 'emergency'];
  if (!data.appointmentType) {
    errors.appointmentType = 'يجب تحديد نوع الحجز';
  } else if (!validTypes.includes(data.appointmentType)) {
    errors.appointmentType = 'نوع الحجز غير صحيح';
  }

  // التحقق من فصيلة الدم
  if (data.bloodType) {
    const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!validBloodTypes.includes(data.bloodType)) {
      errors.bloodType = 'فصيلة الدم غير صحيحة';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};


export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};


export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
