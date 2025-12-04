import React from 'react';
import ToastNotification from './components/ToastNotification';
import IdleTimerComponent from './components/IdleTimerComponent';
import IconComponent from './components/IconComponent';
import Button from './components/Button';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <div className="app">
      <div className="header" style={{display: 'flex', gap: 12, alignItems: 'center'}}>
        <IconComponent />
        <div>
          <h1>My React App — интеграция библиотек</h1>
          <p className="small">React Icons • React Toastify • React Idle Timer</p>
        </div>
      </div>

      <div className="card">
        <h2>Уведомления (React Toastify)</h2>
        <p className="small">Демонстрация toast.success, toast.error и toast.warning</p>
        <div className="controls">
          <ToastNotification />
        </div>
      </div>

      <div style={{ height: 12 }} />

      <div className="card" style={{ marginTop: 12 }}>
        <h2>Таймер бездействия (React Idle Timer)</h2>
        <p className="small">При бездействии покажем уведомление и отобразим кнопку для продолжения</p>
        <div style={{ marginTop: 8 }}>
          <IdleTimerComponent />
        </div>
      </div>

      <div style={{ height: 12 }} />

      <div className="card" style={{ marginTop: 12 }}>
        <h2>Кнопки и иконки (React Icons)</h2>
        <p className="small">Компонент Button использует иконки и показывает подходящий стиль.</p>
        <div style={{ marginTop: 8 }}>
          <Button onClick={() => alert('Primary action clicked')}>Primary action</Button>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
}
