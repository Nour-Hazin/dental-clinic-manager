import React from 'react';
import { FaClock } from 'react-icons/fa';
import PatientCard from '../PatientCard/PatientCard';
import styles from './PatientList.module.css';

const WaitingList = ({ patients, onMove }) => {
  return (
    <div className={`${styles.listContainer} ${styles.waiting} slide-in-right`}>
      <div className={styles.listHeader}>
        <div className={styles.headerIcon}>
          <FaClock />
        </div>
        <div>
          <h3 className={styles.listTitle}>قائمة الانتظار</h3>
          <p className={styles.listSubtitle}>المرضى الموجودون في العيادة</p>
        </div>
        <span className={styles.count}>{patients.length}</span>
      </div>
      
      <div className={styles.listBody}>
        {patients.length === 0 ? (
          <div className={styles.emptyState}>
            <FaClock className={styles.emptyIcon} />
            <p className={styles.emptyText}>لا يوجد مرضى في الانتظار</p>
            <p className={styles.emptySubtext}>سيظهر المرضى هنا عند وصولهم للعيادة</p>
          </div>
        ) : (
          <div className={styles.cardGrid}>
            {patients.map((patient, index) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onMove={onMove}
                showActions={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WaitingList;
