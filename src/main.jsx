import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { questions } from './questions';
import './styles.css';

const categories = ['Semua', 'TWK', 'TIU', 'TKP'];
const duration = 30 * 60;

function App() {
  const [screen, setScreen] = useState('home');
  const [category, setCategory] = useState('Semua');
  const [answers, setAnswers] = useState({});
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(duration);
  const [showReview, setShowReview] = useState(false);

  const pool = useMemo(() => category === 'Semua' ? questions : questions.filter(q => q.category === category), [category]);
  const q = pool[index];

  useEffect(() => {
    if (screen !== 'quiz') return;
    const timer = setInterval(() => setSeconds(s => {
      if (s <= 1) { clearInterval(timer); setScreen('result'); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [screen]);

  const formatTime = n => `${String(Math.floor(n / 60)).padStart(2,'0')}:${String(n % 60).padStart(2,'0')}`;
  const start = () => { setAnswers({}); setIndex(0); setSeconds(duration); setShowReview(false); setScreen('quiz'); };
  const choose = label => setAnswers(a => ({...a, [q.id]: label}));
  const finish = () => setScreen('result');

  const score = pool.reduce((total, item) => {
    const selected = item.options.find(o => o.label === answers[item.id]);
    if (item.category === 'TKP') return total + (selected?.score || 0);
    return total + (answers[item.id] === item.answer ? 5 : 0);
  }, 0);
  const maxScore = pool.reduce((total, item) => total + (item.category === 'TKP' ? 5 : 5), 0);
  const correct = pool.filter(item => item.category !== 'TKP' && answers[item.id] === item.answer).length;

  if (screen === 'home') return <main className="shell">
    <header className="top"><div className="brand"><span className="brand-mark">R</span> RUANG SKD</div><span className="top-note">BPK · Formasi Pemeriksa Ahli Pertama</span></header>
    <section className="hero">
      <div className="eyebrow">PERSIAPAN SELEKSI CPNS</div>
      <h1>Latihan terarah.<br/><em>Lebih siap menghadapi SKD.</em></h1>
      <p>Simulasi latihan TWK, TIU, dan TKP dengan timer, hasil otomatis, dan pembahasan. Disiapkan untuk persiapan SKD CPNS BPK.</p>
      <div className="hero-actions"><button className="primary" onClick={start}>Mulai latihan <span>→</span></button><span className="muted">Soal contoh · Bisa diganti dari file bank soal</span></div>
      <div className="target-role"><span className="target-kicker">FORMASI PILIHAN</span><strong>Pemeriksa Ahli Pertama</strong><span>BPK · Kualifikasi S-1 Sistem Informasi</span></div>
    </section>
    <section className="stats">
      <article><span className="stat-icon">◎</span><div><b>TWK</b><small>Tes Wawasan Kebangsaan</small></div></article>
      <article><span className="stat-icon">⌘</span><div><b>TIU</b><small>Tes Intelegensia Umum</small></div></article>
      <article><span className="stat-icon">✦</span><div><b>TKP</b><small>Tes Karakteristik Pribadi</small></div></article>
    </section>
    <section className="how"><div><div className="eyebrow">MULAI DARI SINI</div><h2>Fokus belajar, pantau progres.</h2></div><div className="how-copy">Pilih kategori saat mulai. Kerjakan soal sebelum waktu habis, lalu tinjau hasil dan pembahasan untuk mengetahui bagian yang perlu dilatih.</div></section>
    <footer>Ruang SKD <span>•</span> Persiapan SKD CPNS BPK · Pemeriksa Ahli Pertama <span>•</span> Soal contoh, bukan soal resmi</footer>
  </main>;

  if (screen === 'quiz' && q) return <main className="quiz-shell">
    <header className="quiz-head"><button className="wordmark" onClick={() => setScreen('home')}>← Ruang SKD</button><div className="timer"><span>◷</span> {formatTime(seconds)}</div></header>
    <div className="progress-track"><div style={{width:`${((index+1)/pool.length)*100}%`}}/></div>
    <div className="quiz-layout">
      <section className="question-panel">
        <div className="question-meta"><span className={`tag ${q.category.toLowerCase()}`}>{q.category}</span><span>Soal {index+1} dari {pool.length}</span></div>
        <h1>{q.question}</h1>
        <div className="options">{q.options.map(opt => <button key={opt.label} className={`option ${answers[q.id]===opt.label?'selected':''}`} onClick={() => choose(opt.label)}><span className="option-label">{opt.label}</span><span>{opt.text}</span></button>)}</div>
        <div className="question-actions"><button className="secondary" disabled={index===0} onClick={() => setIndex(i=>i-1)}>← Sebelumnya</button>{index < pool.length-1 ? <button className="primary" onClick={() => setIndex(i=>i+1)}>Berikutnya →</button> : <button className="primary" onClick={finish}>Selesaikan latihan</button>}</div>
      </section>
      <aside className="question-nav"><h3>Navigasi soal</h3><p>{Object.keys(answers).length} dari {pool.length} dijawab</p><div className="number-grid">{pool.map((item,i)=><button key={item.id} className={`${index===i?'current':''} ${answers[item.id]?'answered':''}`} onClick={()=>setIndex(i)}>{i+1}</button>)}</div><div className="legend"><span><i className="current-dot"/>Aktif</span><span><i className="answered-dot"/>Dijawab</span></div><button className="finish-btn" onClick={finish}>Akhiri latihan</button></aside>
    </div>
  </main>;

  return <main className="result-shell">
    <header className="quiz-head"><button className="wordmark" onClick={() => setScreen('home')}>← Ruang SKD</button><span className="top-note">Hasil latihan</span></header>
    <section className="result-card">
      <div className="result-symbol">✓</div><div className="eyebrow">LATIHAN SELESAI</div><h1>Bagus, kamu sudah menyelesaikan latihan.</h1>
      <div className="score">{score}<small> / {maxScore}</small></div><p className="result-sub">Skor latihan contoh · {correct} jawaban benar pada TWK/TIU</p>
      <div className="result-actions"><button className="primary" onClick={()=>setShowReview(v=>!v)}>{showReview?'Sembunyikan pembahasan':'Lihat pembahasan'}</button><button className="secondary" onClick={start}>Ulangi latihan</button></div>
    </section>
    {showReview && <section className="review"><h2>Jawaban dan pembahasan</h2>{pool.map((item,i)=><article key={item.id} className="review-item"><div className="question-meta"><span className={`tag ${item.category.toLowerCase()}`}>{item.category}</span><span>Soal {i+1}</span></div><h3>{item.question}</h3><p><b>Jawaban kamu:</b> {answers[item.id] || 'Belum dijawab'}</p><p><b>Kunci:</b> {item.category==='TKP'?'Penilaian berbobot sesuai opsi':item.answer}</p><p>{item.explanation}</p></article>)}</section>}
    <footer>Skor ini hanya untuk latihan demonstrasi, bukan hasil resmi seleksi CPNS.</footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
