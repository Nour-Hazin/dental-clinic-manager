import React from 'react';
import { PatientProvider } from './context/PatientContext';
import MainPage from './pages/MainPage';
import './App.css';

function App() {
  return (
    <PatientProvider>
      <MainPage />
    </PatientProvider>
  );
}

export default App;