import React from 'react';
import { FaUser, FaPhone, FaTint, FaCalendar, FaTrash, FaArrowLeft, FaPlay } from 'react-icons/fa';
import { formatDate, formatPhoneNumber } from '../../utils/validation';
import styles from './PatientCard.module.css';

const PatientCard = ({ patient, onMove, onCancel, showActions = true }) => {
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
    <div className={`${styles.card} ${getTypeClass(patient.appointmentType)} fade-in stagger-item hover-lift`}>
      <div className={styles.cardHeader}>
        <div className={styles.avatarSmall}>
          <FaUser />
        </div>
        <div className={styles.headerInfo}>
          <h4 className={styles.patientName}>{patient.name}</h4>
          <span className={`${styles.badge} ${getTypeClass(patient.appointmentType)}`}>
            {getTypeLabel(patient.appointmentType)}
          </span>
        </div>
      </div>
      
      <div className={styles.cardBody}>
        <div className={styles.infoItem}>
          <FaPhone className={styles.icon} />
          <span className={styles.infoText}>{formatPhoneNumber(patient.phone)}</span>
        </div>
        
        <div className={styles.infoItem}>
          <FaTint className={styles.icon} />
          <span className={styles.infoText}>
            {patient.bloodType ? `فصيلة الدم: ${patient.bloodType}` : 'فصيلة الدم: غير محدد'}
          </span>
        </div>
        
        <div className={styles.infoItem}>
          <FaCalendar className={styles.icon} />
          <span className={styles.infoText}>{formatDate(patient.appointmentDate)}</span>
        </div>
      </div>
      
      {showActions && (
        <div className={styles.cardActions}>
          {patient.status === 'upcoming' && (
            <>
              <button 
                className={`${styles.actionButton} ${styles.moveButton}`}
                onClick={() => onMove(patient.id, 'waiting')}
                title="نقل للانتظار"
              >
                <FaArrowLeft /> نقل للانتظار
              </button>
              <button 
                className={`${styles.actionButton} ${styles.cancelButton}`}
                onClick={() => onCancel(patient.id)}
                title="إلغاء الحجز"
              >
                <FaTrash />
              </button>
            </>
          )}
          
          {patient.status === 'waiting' && (
            <button 
              className={`${styles.actionButton} ${styles.startButton}`}
              onClick={() => onMove(patient.id, 'current')}
              title="بدء المعالجة"
            >
              <FaPlay /> بدء المعالجة
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PatientCard;
