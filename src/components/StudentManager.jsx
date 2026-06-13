import React, { useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { getStudents, saveStudents } from '../utils/storage';

const StudentManager = ({ isOpen, onClose, onUpdate }) => {
  const [students, setStudents] = useState(getStudents());
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!inputText.trim()) return;
    
    // Split by comma or newline
    const newNames = inputText
      .split(/[\n,]+/)
      .map(name => name.trim())
      .filter(name => name !== '');

    const updated = [...students, ...newNames];
    const uniqueUpdated = [...new Set(updated)]; // Remove duplicates
    
    setStudents(uniqueUpdated);
    saveStudents(uniqueUpdated);
    onUpdate(uniqueUpdated);
    setInputText('');
  };

  const handleDelete = (nameToDelete) => {
    const updated = students.filter(name => name !== nameToDelete);
    setStudents(updated);
    saveStudents(updated);
    onUpdate(updated);
  };

  const handleClearAll = () => {
    if (confirm('모든 학생을 삭제하시겠습니까?')) {
      setStudents([]);
      saveStudents([]);
      onUpdate([]);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">학생 명단 관리</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div>
          <textarea
            className="input-field"
            placeholder="이름을 입력하세요. 쉼표(,)나 줄바꿈으로 여러 명을 한 번에 추가할 수 있습니다."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button className="btn-neon" onClick={handleAdd} style={{ width: '100%', marginBottom: '1rem' }}>
            추가하기
          </button>
        </div>

        <div className="student-list">
          {students.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'gray' }}>등록된 학생이 없습니다.</p>
          ) : (
            students.map((name, idx) => (
              <div key={idx} className="student-item">
                <span>{name}</span>
                <button className="delete-btn" onClick={() => handleDelete(name)}>
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {students.length > 0 && (
          <button className="btn-neon pink" onClick={handleClearAll} style={{ width: '100%' }}>
            전체 삭제
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentManager;
