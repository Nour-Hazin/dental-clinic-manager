import React from 'react';
import { FaUser, FaPhone, FaTint, FaCalendar, FaCheckCircle, FaClock } from 'react-icons/fa';
import { formatDate, formatPhoneNumber } from '../../utils/validation';
import styles from './CurrentPatient.module.css';

const CurrentPatient = ({ patient, onComplete }) => {
  if (!patient) {
    return (
      <div className={`${styles.emptyState} fade-in`}>
        <div className={styles.emptyIcon}>
          <FaClock />
        </div>
        <h3>لا يوجد مريض حالياً</h3>
        <p>في انتظار المريض التالي...</p>
      </div>
    );
  }

  const getTypeLabel = (type) => {
    const types = {
      scheduled: 'حجز مسبق',
      walkin: 'مباشر',
      emergency: 'إسعافي'
    };
    return types[type] || type;
  };

  const getTypeClass = (type) => {
    return styles[type] || '';
  };

  return (
    <div className={`${styles.currentPatient} ${getTypeClass(patient.appointmentType)} fade-in`}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h2 className={styles.title}>المريض الحالي</h2>
        </div>
      </div>
      
      <div className={styles.body}>
        <div className={styles.patientInfo}>
          <div className={styles.mainInfo}>
            <div className={styles.avatar}>
              <FaUser />
            </div>
            <div>
              <h3 className={styles.patientName}>{patient.name}</h3>
              <p className={styles.patientId}>رقم المريض: {patient.id.slice(0, 8)}</p>
            </div>
          </div>
          
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <FaPhone className={styles.detailIcon} />
              <div>
                <span className={styles.detailLabel}>رقم الهاتف</span>
                <span className={styles.detailValue}>{formatPhoneNumber(patient.phone)}</span>
              </div>
            </div>
            
            <div className={styles.detailItem}>
              <FaTint className={styles.detailIcon} />
              <div>
                <span className={styles.detailLabel}>فصيلة الدم</span>
                <span className={styles.detailValue}>{patient.bloodType || 'غير محدد'}</span>
              </div>
            </div>
            
            <div className={styles.detailItem}>
              <FaCalendar className={styles.detailIcon} />
              <div>
                <span className={styles.detailLabel}>تاريخ الحجز</span>
                <span className={styles.detailValue}>{formatDate(patient.appointmentDate)}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.actions}>
          <button 
            className={styles.completeButton}
            onClick={onComplete}
          >
            <FaCheckCircle /> إنهاء المعالجة
          </button>
        </div>
      </div>
    </div>
  );
};

export default CurrentPatient;
