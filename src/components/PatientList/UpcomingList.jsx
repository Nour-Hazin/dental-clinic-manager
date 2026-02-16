import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import PatientCard from '../PatientCard/PatientCard';
import styles from './PatientList.module.css';

const UpcomingList = ({ patients, onMove, onCancel }) => {
  return (
    <div className={`${styles.listContainer} ${styles.upcoming} slide-in-left`}>
      <div className={styles.listHeader}>
        <div className={styles.headerIcon}>
          <FaCalendarAlt />
        </div>
        <div>
          <h3 className={styles.listTitle}>الحجوزات القادمة</h3>
          <p className={styles.listSubtitle}>المواعيد المحجوزة مسبقاً</p>
        </div>
        <span className={styles.count}>{patients.length}</span>
      </div>
      
      <div className={styles.listBody}>
        {patients.length === 0 ? (
          <div className={styles.emptyState}>
            <FaCalendarAlt className={styles.emptyIcon} />
            <p className={styles.emptyText}>لا توجد حجوزات قادمة</p>
            <p className={styles.emptySubtext}>يمكنك إضافة حجز جديد من الزر أعلاه</p>
          </div>
        ) : (
          <div className={styles.cardGrid}>
            {patients.map((patient, index) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onMove={onMove}
                onCancel={onCancel}
                showActions={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingList;
