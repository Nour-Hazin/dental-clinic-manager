import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [currentPatient, setCurrentPatient] = useState(null);
  const [completedPatients, setCompletedPatients] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedPatients = localStorage.getItem('patients');
    const savedCurrent = localStorage.getItem('currentPatient');
    const savedCompleted = localStorage.getItem('completedPatients');
    
    if (savedPatients) {
      try {
        setPatients(JSON.parse(savedPatients));
      } catch (error) {
        console.error('Error loading patients:', error);
      }
    }
    
    if (savedCurrent) {
      try {
        setCurrentPatient(JSON.parse(savedCurrent));
      } catch (error) {
        console.error('Error loading current patient:', error);
      }
    }
    
    if (savedCompleted) {
      try {
        setCompletedPatients(JSON.parse(savedCompleted));
      } catch (error) {
        console.error('Error loading completed patients:', error);
      }
    }
    
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('patients', JSON.stringify(patients));
    }
  }, [patients, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      if (currentPatient) {
        localStorage.setItem('currentPatient', JSON.stringify(currentPatient));
      } else {
        localStorage.removeItem('currentPatient');
      }
    }
  }, [currentPatient, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('completedPatients', JSON.stringify(completedPatients));
    }
  }, [completedPatients, isLoaded]);

  // إضافة مريض جديد
  const addPatient = (patientData) => {
    const newPatient = {
      id: uuidv4(),
      ...patientData,
      status: 'upcoming',
      createdAt: new Date().toISOString()
    };
    setPatients(prev => [...prev, newPatient]);
    return newPatient;
  };

  // نقل مريض للانتظار
  const moveToWaiting = (patientId) => {
    setPatients(prev => prev.map(p => 
      p.id === patientId ? { ...p, status: 'waiting' } : p
    ));
  };

  // نقل مريض للمعالجة الحالية
  const moveToCurrent = (patientId) => {
    const patient = patients.find(p => p.id === patientId);
    
    if (!patient) return;
    
    // إذا كان هناك مريض حالي، نضيفه لقائمة المكتملين
    if (currentPatient) {
      setPatients(prev => [...prev, { ...currentPatient, status: 'completed' }]);
    }
    
    // نجعل المريض الجديد هو الحالي ونحذفه من القائمة
    setCurrentPatient({ ...patient, status: 'current' });
    setPatients(prev => prev.filter(p => p.id !== patientId));
  };

  // إلغاء حجز
  const cancelAppointment = (patientId) => {
    setPatients(prev => prev.filter(p => p.id !== patientId));
  };

  // إكمال المعالجة الحالية
  const completeCurrentPatient = () => {
    if (currentPatient) {
      const completedPatient = {
        ...currentPatient,
        status: 'completed',
        completedAt: new Date().toISOString()
      };
      setCompletedPatients(prev => [completedPatient, ...prev]);
    }
    setCurrentPatient(null);
  };

  // الحصول على المرضى حسب الحالة
  const getPatientsByStatus = (status) => {
    return patients.filter(p => p.status === status);
  };

  // الحصول على عدد المرضى حسب الحالة
  const getCountByStatus = (status) => {
    return patients.filter(p => p.status === status).length;
  };

  const value = {
    patients,
    currentPatient,
    completedPatients,
    addPatient,
    moveToWaiting,
    moveToCurrent,
    cancelAppointment,
    completeCurrentPatient,
    getPatientsByStatus,
    getCountByStatus
  };

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};