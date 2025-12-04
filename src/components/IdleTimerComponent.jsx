import React, { useState, useRef } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import { toast } from 'react-toastify';

export default function IdleTimerComponent(){
  const [isIdle, setIsIdle] = useState(false);
  const [lastActive, setLastActive] = useState(null);
  const idleTimerRef = useRef(null);

  const handleOnIdle = () => {
    setIsIdle(true);
    setLastActive(new Date().toLocaleTimeString());
    toast.warn('Пользователь неактивен — выполните действие или вас автоматически выкинет.');
  };

  const handleOnActive = () => {
    setIsIdle(false);
    toast.success('Добро пожаловать обратно!');
  };

  const handleOnAction = () => {
    // отслеживание действий, если нужно
  };

  useIdleTimer({
    ref: idleTimerRef,
    timeout: 1000 * 15, // 15 секунд для демонстрации
    onIdle: handleOnIdle,
    onActive: handleOnActive,
    onAction: handleOnAction,
    debounce: 500
  });

  const continueSession = () => {
    if (idleTimerRef.current && typeof idleTimerRef.current.reset === 'function') {
      idleTimerRef.current.reset();
      setIsIdle(false);
      toast.info('Сессия продлена');
    }
  };

  return (
    <div>
      <div style={{display:'flex',gap:10,alignItems:'center'}}>
        <div className="small">Статус: {isIdle ? 'Неактивен' : 'Активен'}</div>
        {isIdle && <button onClick={continueSession} style={{padding:'6px 10px',borderRadius:8}}>Продолжить сессию</button>}
      </div>

      {lastActive && <div className="small">Время последней активности: {lastActive}</div>}
    </div>
  );
}
