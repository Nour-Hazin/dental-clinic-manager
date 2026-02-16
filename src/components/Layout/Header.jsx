import React, { useContext } from 'react';
import { FaPlus, FaTooth } from 'react-icons/fa';
import { PatientContext } from '../../context/PatientContext';
import styles from './Header.module.css';

const Header = ({ onAddPatient }) => {
  const { getCountByStatus, currentPatient } = useContext(PatientContext);
  
  const waitingCount = getCountByStatus('waiting');
  const upcomingCount = getCountByStatus('upcoming');

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <FaTooth className={styles.icon} />
            <div>
              <h1 className={styles.title}>عيادة الأسنان</h1>
              <p className={styles.subtitle}>نظام إدارة الحجوزات</p>
            </div>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{currentPatient ? 1 : 0}</span>
              <span className={styles.statLabel}>الحالي</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{waitingCount}</span>
              <span className={styles.statLabel}>في الانتظار</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{upcomingCount}</span>
              <span className={styles.statLabel}>القادمون</span>
            </div>
          </div>
          
          <button 
            className={styles.addButton}
            onClick={onAddPatient}
          >
            <FaPlus /> إضافة مريض
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
