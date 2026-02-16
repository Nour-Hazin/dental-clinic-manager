import React, { useState, useContext } from 'react';
import { PatientContext } from '../context/PatientContext';
import Header from '../components/Layout/Header';
import CurrentPatient from '../components/CurrentPatient/CurrentPatient';
import WaitingList from '../components/PatientList/WaitingList';
import UpcomingList from '../components/PatientList/UpcomingList';
import CompletedList from '../components/CompletedList/CompletedList';
import AddPatientModal from '../components/Modals/AddPatientModal';
import { useNotification } from '../hooks/useNotification';

const MainPage = () => {
  const [showModal, setShowModal] = useState(false);
  const { showSuccess, showError, showConfirm } = useNotification();
  
  const {
    currentPatient,
    completedPatients,
    addPatient,
    moveToWaiting,
    moveToCurrent,
    cancelAppointment,
    completeCurrentPatient,
    getPatientsByStatus
  } = useContext(PatientContext);

  const waitingPatients = getPatientsByStatus('waiting');
  const upcomingPatients = getPatientsByStatus('upcoming');

  // معالجة إضافة مريض جديد
  const handleAddPatient = async (data) => {
    try {
      addPatient(data);
      setShowModal(false);
      showSuccess('تم إضافة المريض بنجاح');
    } catch (error) {
      showError('حدث خطأ أثناء إضافة المريض');
      console.error('Error adding patient:', error);
    }
  };

  // معالجة نقل المريض بين الحالات
  const handleMove = async (patientId, toStatus) => {
    try {
      if (toStatus === 'waiting') {
        moveToWaiting(patientId);
        showSuccess('تم نقل المريض لقائمة الانتظار');
      } else if (toStatus === 'current') {
        if (currentPatient) {
          const confirmed = await showConfirm(
            'يوجد مريض قيد المعالجة حالياً. هل تريد إنهاء معالجته والبدء بمريض جديد؟',
            'تنبيه'
          );
          if (!confirmed) return;
        }
        moveToCurrent(patientId);
        showSuccess('تم بدء معالجة المريض');
      }
    } catch (error) {
      showError('حدث خطأ أثناء نقل المريض');
      console.error('Error moving patient:', error);
    }
  };

  // معالجة إلغاء الحجز
  const handleCancel = async (patientId) => {
    try {
      const confirmed = await showConfirm(
        'هل تريد إلغاء هذا الحجز؟ لا يمكن التراجع عن هذا الإجراء.',
        'تأكيد الإلغاء'
      );
      
      if (confirmed) {
        cancelAppointment(patientId);
        showSuccess('تم إلغاء الحجز بنجاح');
      }
    } catch (error) {
      showError('حدث خطأ أثناء إلغاء الحجز');
      console.error('Error cancelling appointment:', error);
    }
  };

  // معالجة إنهاء المعالجة
  const handleComplete = async () => {
    try {
      const confirmed = await showConfirm(
        'هل انتهيت من معالجة المريض؟',
        'إنهاء المعالجة'
      );
      
      if (confirmed) {
        completeCurrentPatient();
        showSuccess('تم إنهاء المعالجة بنجاح');
      }
    } catch (error) {
      showError('حدث خطأ أثناء إنهاء المعالجة');
      console.error('Error completing treatment:', error);
    }
  };

  return (
    <div className="app-container">
      <Header onAddPatient={() => setShowModal(true)} />
      
      <main className="container my-4">
        {/* المريض الحالي */}
        <CurrentPatient 
          patient={currentPatient} 
          onComplete={handleComplete}
        />
        
        {/* قوائم المرضى */}
        <div className="row g-4">
          <div className="col-lg-6">
            <WaitingList 
              patients={waitingPatients}
              onMove={handleMove}
            />
          </div>
          
          <div className="col-lg-6">
            <UpcomingList 
              patients={upcomingPatients}
              onMove={handleMove}
              onCancel={handleCancel}
            />
          </div>
        </div>
        
        {/* سجل المرضى المعالجين */}
        <CompletedList patients={completedPatients} />
      </main>

      {/* نموذج إضافة مريض */}
      <AddPatientModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSubmit={handleAddPatient}
      />
    </div>
  );
};

export default MainPage;