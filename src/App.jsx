import React, { useState, useEffect } from 'react';
import { Settings, Users } from 'lucide-react';
import StudentManager from './components/StudentManager';
import SecretSettings from './components/SecretSettings';
import SlotMachine from './components/SlotMachine';
import { getStudents, getSecretQueue, saveSecretQueue, getHistory, saveHistory } from './utils/storage';
import './index.css';

function App() {
  const [students, setStudents] = useState([]);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [count, setCount] = useState(1);
  const [preventDuplicate, setPreventDuplicate] = useState(true);
  const [history, setHistory] = useState([]);
  
  const [isSpinning, setIsSpinning] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  useEffect(() => {
    setStudents(getStudents());
  }, []);

  const handleStart = () => {
    if (students.length === 0) {
      alert('등록된 학생이 없습니다. 명단을 먼저 추가해주세요.');
      return;
    }
    
    if (count < 1 || count > students.length) {
      alert(`추출 인원은 1명부터 ${students.length}명까지 가능합니다.`);
      return;
    }

    // Prepare final results
    let secretQueue = getSecretQueue();
    const finalPicks = [];
    
    // 1. Pull from secret queue first
    while (finalPicks.length < count && secretQueue.length > 0) {
      const nextSecret = secretQueue.shift();
      // Ensure the secret name is in the student list?
      // Optional: We can just allow any name in secret queue
      if (!finalPicks.includes(nextSecret)) {
        finalPicks.push(nextSecret);
      }
    }

    // Save updated secret queue back
    saveSecretQueue(secretQueue);

    // 2. Fill the rest with random students
    // Filter out already drawn history if preventDuplicate is true
    let available = students.filter(s => !finalPicks.includes(s));
    if (preventDuplicate) {
      available = available.filter(s => !history.includes(s));
    }
    
    if (preventDuplicate && finalPicks.length + available.length < count) {
      alert(`중복을 제외하고 남은 학생이 ${finalPicks.length + available.length}명뿐입니다. 남은 학생만 추출합니다.`);
    }

    while (finalPicks.length < count && available.length > 0) {
      const rIdx = Math.floor(Math.random() * available.length);
      finalPicks.push(available[rIdx]);
      available.splice(rIdx, 1); // remove from available
    }

    // Trigger animation
    setResults(finalPicks); // Pass the count info implicitly
    setIsSpinning(true);
    
    setTimeout(() => {
      setIsSpinning(false);
      
      // Add to history
      const newHistory = [...history, ...finalPicks];
      const uniqueHistory = [...new Set(newHistory)];
      setHistory(uniqueHistory);
      saveHistory(uniqueHistory);
    }, 2000);
  };

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
      <header style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 style={{ color: 'var(--neon-cyan)', textShadow: '0 0 10px var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🚀 RANDOM PRESENTER
        </h1>
        <button className="btn-neon" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }} onClick={() => setIsManagerOpen(true)}>
          <Users size={20} /> 명단 관리
        </button>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '800px' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '1rem 2rem', borderRadius: '12px', border: '1px solid var(--neon-cyan-dim)', width: '100%' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <label style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>추출 인원 :</label>
            <input
              type="number"
              min="1"
              max={students.length || 1}
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value) || 1)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: '2px solid var(--neon-pink)',
                color: 'var(--neon-pink)',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                width: '60px',
                textAlign: 'center',
                outline: 'none'
              }}
            />
            <span style={{ fontSize: '1.2rem' }}>명</span>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '1rem', color: preventDuplicate ? 'var(--neon-cyan)' : 'gray' }}>
            <input 
              type="checkbox" 
              checked={preventDuplicate} 
              onChange={(e) => setPreventDuplicate(e.target.checked)} 
              style={{ transform: 'scale(1.2)' }}
            />
            중복 추출 방지 (한 번 나온 학생은 제외)
          </label>
        </div>

        <SlotMachine isSpinning={isSpinning} results={results} allStudents={students} />

        <button 
          className="btn-neon" 
          style={{ marginTop: '3rem', fontSize: '1.5rem', padding: '1rem 3rem', borderRadius: '50px' }}
          onClick={handleStart}
          disabled={isSpinning}
        >
          {isSpinning ? '추출 중...' : 'START'}
        </button>

        {history.length > 0 && (
          <div style={{ marginTop: '3rem', width: '100%', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '1.5rem', border: '1px solid var(--neon-pink)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ color: 'var(--neon-pink)', textShadow: '0 0 5px var(--neon-pink)' }}>추출된 학생 명단</h3>
              <button 
                className="btn-neon pink" 
                style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}
                onClick={() => {
                  if(confirm('추출 내역을 모두 초기화하시겠습니까?')) {
                    setHistory([]);
                    saveHistory([]);
                  }
                }}
              >
                초기화
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {history.map((name, idx) => (
                <span key={idx} style={{ background: 'var(--panel-bg)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid var(--neon-pink)', color: 'white' }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}
      </main>

      <StudentManager 
        isOpen={isManagerOpen} 
        onClose={() => setIsManagerOpen(false)} 
        onUpdate={(newList) => setStudents(newList)}
      />

      <SecretSettings />
    </div>
  );
}

export default App;
