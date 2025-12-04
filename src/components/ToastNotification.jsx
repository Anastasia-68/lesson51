import React from 'react';
import { toast } from 'react-toastify';
import { FiCheckCircle, FiXCircle, FiAlertTriangle } from 'react-icons/fi';

export default function ToastNotification(){
  const notifySuccess = () => toast.success('Операция выполнена успешно!');
  const notifyError = () => toast.error('Произошла ошибка при выполнении');
  const notifyWarn = () => toast.warn('Внимание: проверьте введённые данные');

  return (
    <div style={{display:'flex',gap:8}}>
      <button onClick={notifySuccess} style={btnStyle}>
        <FiCheckCircle style={{marginRight:6}}/> Success
      </button>
      <button onClick={notifyError} style={btnStyle}>
        <FiXCircle style={{marginRight:6}}/> Error
      </button>
      <button onClick={notifyWarn} style={btnStyle}>
        <FiAlertTriangle style={{marginRight:6}}/> Warning
      </button>
    </div>
  );
}

const btnStyle = {
  padding:'8px 12px',
  borderRadius:8,
  border:'1px solid rgba(0,0,0,0.06)',
  background:'#fff',
  cursor:'pointer'
};
