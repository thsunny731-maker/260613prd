import React, { useState, useEffect } from 'react';
import { getSecretQueue, saveSecretQueue } from '../utils/storage';

const SecretSettings = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [queue, setQueue] = useState([]);
  const [nextPerson, setNextPerson] = useState('');

  useEffect(() => {
    setQueue(getSecretQueue());

    const handleKeyDown = (e) => {
      // Ctrl + Shift + P
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!nextPerson.trim()) return;
    const updated = [...queue, nextPerson.trim()];
    setQueue(updated);
    saveSecretQueue(updated);
    setNextPerson('');
  };

  const handleRemove = (idxToRemove) => {
    const updated = queue.filter((_, idx) => idx !== idxToRemove);
    setQueue(updated);
    saveSecretQueue(updated);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsOpen(false)} style={{ background: 'rgba(0,0,0,0.9)' }}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ border: '1px solid var(--neon-pink)' }}>
        <div className="modal-header">
          <h2 className="modal-title" style={{ color: 'var(--neon-pink)', textShadow: '0 0 5px var(--neon-pink)' }}>
            비밀 모드 (교사용)
          </h2>
          <button className="close-btn" onClick={() => setIsOpen(false)}>X</button>
        </div>

        <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#ccc' }}>
          여기에 입력한 학생이 다음 발표자로 우선 추출됩니다. (위에서부터 차례대로 나옵니다.)
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <input
            className="input-field"
            style={{ marginBottom: 0 }}
            placeholder="학생 이름"
            value={nextPerson}
            onChange={(e) => setNextPerson(e.target.value)}
          />
          <button className="btn-neon pink" onClick={handleAdd}>추가</button>
        </div>

        <div className="student-list">
          {queue.map((name, idx) => (
            <div key={idx} className="student-item" style={{ borderLeftColor: 'var(--neon-pink)' }}>
              <span>{idx + 1}. {name}</span>
              <button className="delete-btn" onClick={() => handleRemove(idx)}>삭제</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecretSettings;
