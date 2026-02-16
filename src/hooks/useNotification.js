import Swal from 'sweetalert2';

export const useNotification = () => {
  const showSuccess = (message) => {
    Swal.fire({
      icon: 'success',
      title: 'نجح!',
      text: message,
      timer: 2000,
      showConfirmButton: false,
      position: 'top-end',
      toast: true,
      timerProgressBar: true
    });
  };

  const showError = (message) => {
    Swal.fire({
      icon: 'error',
      title: 'خطأ!',
      text: message,
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#d33'
    });
  };

  const showWarning = (message) => {
    Swal.fire({
      icon: 'warning',
      title: 'تنبيه!',
      text: message,
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#f39c12'
    });
  };

  const showConfirm = async (message, title = 'هل أنت متأكد؟') => {
    const result = await Swal.fire({
      title: title,
      text: message,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'نعم، تأكيد',
      cancelButtonText: 'إلغاء',
      reverseButtons: true
    });
    return result.isConfirmed;
  };

  return { showSuccess, showError, showWarning, showConfirm };
};
