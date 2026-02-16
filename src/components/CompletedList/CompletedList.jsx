import React from 'react';
import { FaCheckCircle, FaHistory } from 'react-icons/fa';
import {  formatPhoneNumber } from '../../utils/validation';
import styles from './CompletedList.module.css';

const CompletedList = ({ patients }) => {
  if (!patients || patients.length === 0) {
    return null; 
  }

  return (
    <div className={`${styles.listContainer} fade-in`}>
      <div className={styles.listHeader}>
        <div className={styles.headerIcon}>
          <FaHistory />
        </div>
        <div>
          <h3 className={styles.listTitle}>سجل المرضى المعالجين</h3>
          <p className={styles.listSubtitle}>آخر المرضى الذين تمت معالجتهم</p>
        </div>
        <span className={styles.count}>{patients.length}</span>
      </div>
      
      <div className={styles.listBody}>
        <div className={styles.historyGrid}>
          {patients.slice(0, 10).map((patient) => (
            <div key={patient.id} className={`${styles.historyCard} stagger-item`}>
              <div className={styles.cardHeader}>
                <FaCheckCircle className={styles.checkIcon} />
                <div className={styles.patientInfo}>
                  <h4 className={styles.patientName}>{patient.name}</h4>
                  <span className={styles.patientPhone}>{formatPhoneNumber(patient.phone)}</span>
                </div>
              </div>
              
              <div className={styles.cardFooter}>
                <span className={styles.completedTime}>
                  ✓ تمت المعالجة: {new Date(patient.completedAt).toLocaleString('ar-SA', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        {patients.length > 10 && (
          <div className={styles.showMore}>
            وهناك {patients.length - 10} مريض آخر...
          </div>
        )}
      </div>
    </div>
  );
};

export default CompletedList;
