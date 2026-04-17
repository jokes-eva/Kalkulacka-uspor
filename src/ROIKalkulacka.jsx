import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Clock, TrendingUp, Zap, Sparkles } from 'lucide-react';

export default function ROIKalkulacka() {
  const [hodinovaMzda, setHodinovaMzda] = useState(250);
  const [jednorazoveNaklady, setJednorazoveNaklady] = useState(5000);
  const [mesicniNaklady, setMesicniNaklady] = useState(500);
  
  // Předvyplněné činnosti z obrázku (převod minut/den na hodiny)
  const predvyplneneActivity = [
    { nazev: 'Skenování inboxu', hodiny: 0.33, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' },
    { nazev: 'Třídění složek', hodiny: 0.25, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Odpovědi na FAQ', hodiny: 0.5, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Kopírování dat', hodiny: 0.75, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' },
    { nazev: 'Mazání spamu', hodiny: 0.25, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' },
    { nazev: 'Sociální sítě', hodiny: 0.5, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Newslettery', hodiny: 0.33, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Ověřování darů', hodiny: 0.33, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Tvorba reportů', hodiny: 0.5, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' },
    { nazev: 'Schvalování faktur', hodiny: 0.25, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Správa databáze', hodiny: 0.42, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Upomínky a upozornění', hodiny: 0.17, frekvence: 'denne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Ruční zadávání faktur', hodiny: 6, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' },
    { nazev: 'Personalistika', hodiny: 14, frekvence: 'mesicne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Odesílání pošty (vč. výkazů)', hodiny: 5, frekvence: 'tydne', pocetLidi: 1, emoce: 'neutral' },
    { nazev: 'Analýza tiskové sestavy', hodiny: 8, frekvence: 'mesicne', pocetLidi: 1, emoce: 'nesnasim' },
  ];
  
  const [aktivity, setAktivity] = useState([
    { id: 1, nazev: 'Skenování inboxu', hodiny: 0.33, frekvence: 'denne', pocetLidi: 1, emoce: 'nesnasim' }
  ]);
  
  const [vybranaPredvyplnena, setVybranaPredvyplnena] = useState('');
  
  const frekvenceNaRok = {
    denne: 250,
    tydne: 52,
    mesicne: 12,
    rocne: 1
  };
  
  const pridatAktivitu = () => {
    setAktivity([...aktivity, {
      id: Date.now(),
      nazev: '',
      hodiny: 1,
      frekvence: 'tydne',
      pocetLidi: 1,
      emoce: 'neutral'
    }]);
  };
  
  const pridatPredvyplnenou = () => {
    if (!vybranaPredvyplnena) return;
    const aktivita = predvyplneneActivity.find(a => a.nazev === vybranaPredvyplnena);
    if (aktivita) {
      setAktivity([...aktivity, { ...aktivita, id: Date.now() }]);
      setVybranaPredvyplnena('');
    }
  };
  
  const upravitAktivitu = (id, pole, hodnota) => {
    setAktivity(aktivity.map(a => a.id === id ? { ...a, [pole]: hodnota } : a));
  };
  
  const smazatAktivitu = (id) => {
    setAktivity(aktivity.filter(a => a.id !== id));
  };
  
  const vypocty = useMemo(() => {
    const hodinRocne = aktivity.reduce((sum, a) => {
      return sum + (a.hodiny * frekvenceNaRok[a.frekvence] * a.pocetLidi);
    }, 0);
    
    const usporaRocne = hodinRocne * hodinovaMzda;
    const usporaMesicne = usporaRocne / 12;
    const hodinMesicne = hodinRocne / 12;
    
    const totalNaklady = jednorazoveNaklady + (mesicniNaklady * 12);
    const cistaUsporaRocne = usporaRocne - totalNaklady;
    
    const navratnostMesice = usporaMesicne > mesicniNaklady 
      ? jednorazoveNaklady / (usporaMesicne - mesicniNaklady)
      : null;
    
    const roi = totalNaklady > 0 ? ((cistaUsporaRocne / totalNaklady) * 100) : 0;
    
    const dniUsetreny = hodinRocne / 8;
    
    const dopad = aktivity.filter(a => a.emoce === 'nesnasim').length;
    
    return {
      hodinRocne: Math.round(hodinRocne),
      hodinMesicne: Math.round(hodinMesicne),
      usporaRocne: Math.round(usporaRocne),
      usporaMesicne: Math.round(usporaMesicne),
      cistaUsporaRocne: Math.round(cistaUsporaRocne),
      navratnostMesice: navratnostMesice ? Math.ceil(navratnostMesice) : null,
      roi: Math.round(roi),
      dniUsetreny: Math.round(dniUsetreny),
      totalNaklady: Math.round(totalNaklady),
      nesnesenychAktivit: dopad
    };
  }, [aktivity, hodinovaMzda, jednorazoveNaklady, mesicniNaklady]);
  
  const formatKc = (num) => new Intl.NumberFormat('cs-CZ').format(num) + ' Kč';
  
  const mesiceText = (n) => {
    if (n === 1) return 'měsíc';
    if (n < 5) return 'měsíce';
    return 'měsíců';
  };
  
  const cinnostiText = (n) => {
    if (n === 1) return 'otravná činnost';
    if (n < 5) return 'otravné činnosti';
    return 'otravných činností';
  };
  
  const zmiziText = (n) => {
    if (n === 1) return 'zmizí';
    return 'zmizí';
  };
  
  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#fccc00',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      padding: '32px 16px',
      color: '#000'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        * { box-sizing: border-box; }
        
        .roi-container {
          max-width: 960px;
          margin: 0 auto;
        }
        
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          background: #0415dc;
          border-radius: 3px;
          outline: none;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          background: #fff;
          border: 3px solid #0415dc;
          border-radius: 50%;
          cursor: pointer;
          transition: transform 0.1s;
        }
        
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #fff;
          border: 3px solid #0415dc;
          border-radius: 50%;
          cursor: pointer;
        }
        
        .card {
          background: #fff;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 16px;
        }
        
        .btn-primary {
          background: #0415dc;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 10px 18px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: opacity 0.15s;
          font-family: inherit;
        }
        
        .btn-primary:hover:not(:disabled) {
          opacity: 0.85;
        }
        
        .btn-primary:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        
        .btn-secondary {
          background: #fff;
          color: #0415dc;
          border: 2px solid #0415dc;
          border-radius: 8px;
          padding: 8px 16px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          font-family: inherit;
        }
        
        .btn-secondary:hover {
          background: #eef0ff;
        }
        
        .input {
          border: 1.5px solid #d4d4d4;
          border-radius: 8px;
          background: #fff;
          padding: 10px 12px;
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          outline: none;
          transition: border-color 0.15s;
          width: 100%;
        }
        
        .input:focus {
          border-color: #0415dc;
        }
        
        .step-num {
          background: #0415dc;
          color: #fff;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 15px;
          flex-shrink: 0;
        }
        
        .activity-row {
          display: grid;
          grid-template-columns: 2fr 1fr 0.7fr 0.7fr 1.1fr auto;
          gap: 8px;
          align-items: center;
          padding: 10px;
          background: #fafafa;
          border-radius: 8px;
          margin-bottom: 8px;
        }
        
        @media (max-width: 768px) {
          .activity-row {
            grid-template-columns: 1fr 1fr;
          }
          .desktop-only { display: none !important; }
          .mobile-label { display: block !important; }
        }
        
        .mobile-label {
          display: none;
          font-size: 11px;
          font-weight: 600;
          color: #666;
          margin-bottom: 3px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .metric-card {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
        }
      `}</style>
      
      <div className="roi-container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ 
            display: 'inline-block',
            background: '#0415dc',
            color: '#fff',
            padding: '6px 14px',
            borderRadius: '20px',
            marginBottom: '16px',
            fontWeight: '700',
            fontSize: '11px',
            letterSpacing: '1.5px'
          }}>
            KALKULAČKA ÚSPOR
          </div>
          <h1 style={{ 
            fontSize: 'clamp(32px, 5vw, 48px)',
            margin: '0 0 12px 0',
            color: '#000',
            fontWeight: '800',
            letterSpacing: '-1px',
            lineHeight: '1.1'
          }}>
            Vyplatí se to automatizovat?
          </h1>
          <p style={{ 
            fontSize: '17px',
            maxWidth: '560px',
            margin: '0 auto',
            color: '#333',
            fontWeight: '500',
            lineHeight: '1.5'
          }}>
            Spočítejte si, kolik času a peněz ušetříte, když přestanete dělat otravnou práci ručně.
          </p>
        </div>
        
        {/* Step 1: Hodinová mzda */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <div className="step-num">1</div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#000' }}>Vaše hodinová mzda</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <input 
              type="range" 
              min="100" 
              max="2000" 
              step="10"
              value={hodinovaMzda}
              onChange={(e) => setHodinovaMzda(Number(e.target.value))}
              style={{ flex: '1 1 280px' }}
            />
            <div style={{
              background: '#0415dc',
              color: '#fff',
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '20px',
              fontWeight: '700',
              minWidth: '130px',
              textAlign: 'center'
            }}>
              {formatKc(hodinovaMzda)}/h
            </div>
          </div>
          <p style={{ fontSize: '13px', color: '#666', margin: '10px 0 0 0' }}>
            💡 Tip: počítejte se superhrubou mzdou (hrubá × 1,34)
          </p>
        </div>
        
        {/* Step 2: Aktivity */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <div className="step-num">2</div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#000' }}>Otravné činnosti</h2>
          </div>
          
          {/* Přidat činnost */}
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            marginBottom: '16px',
            flexWrap: 'wrap',
            padding: '14px',
            background: '#f5f5f5',
            borderRadius: '10px'
          }}>
            <select 
              value={vybranaPredvyplnena}
              onChange={(e) => setVybranaPredvyplnena(e.target.value)}
              className="input"
              style={{ flex: '1 1 200px', width: 'auto' }}
            >
              <option value="">Vyberte z typických činností...</option>
              {predvyplneneActivity.map(a => (
                <option key={a.nazev} value={a.nazev}>{a.nazev}</option>
              ))}
            </select>
            <button 
              className="btn-primary"
              onClick={pridatPredvyplnenou}
              disabled={!vybranaPredvyplnena}
            >
              <Plus size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
              Přidat
            </button>
            <button 
              className="btn-secondary"
              onClick={pridatAktivitu}
            >
              <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
              Vlastní
            </button>
          </div>
          
          {/* Header - desktop */}
          {aktivity.length > 0 && (
            <div className="desktop-only" style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 0.7fr 0.7fr 1.1fr auto',
              gap: '8px',
              padding: '0 10px 8px 10px',
              fontSize: '11px',
              fontWeight: '700',
              color: '#666',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              <div>Činnost</div>
              <div>Jak často</div>
              <div>Hodin</div>
              <div>Lidí</div>
              <div>Pocity</div>
              <div></div>
            </div>
          )}
          
          {aktivity.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '32px',
              color: '#888',
              background: '#fafafa',
              borderRadius: '8px'
            }}>
              Zatím žádná činnost — přidejte tu první ☝️
            </div>
          )}
          
          {aktivity.map((a) => (
            <div key={a.id} className="activity-row">
              <div>
                <div className="mobile-label">Činnost</div>
                <input 
                  type="text"
                  value={a.nazev}
                  onChange={(e) => upravitAktivitu(a.id, 'nazev', e.target.value)}
                  placeholder="Název činnosti..."
                  className="input"
                />
              </div>
              <div>
                <div className="mobile-label">Jak často</div>
                <select 
                  value={a.frekvence}
                  onChange={(e) => upravitAktivitu(a.id, 'frekvence', e.target.value)}
                  className="input"
                >
                  <option value="denne">Denně</option>
                  <option value="tydne">Týdně</option>
                  <option value="mesicne">Měsíčně</option>
                  <option value="rocne">Ročně</option>
                </select>
              </div>
              <div>
                <div className="mobile-label">Hodin</div>
                <input 
                  type="number"
                  min="0"
                  step="0.5"
                  value={a.hodiny}
                  onChange={(e) => upravitAktivitu(a.id, 'hodiny', Number(e.target.value))}
                  className="input"
                />
              </div>
              <div>
                <div className="mobile-label">Lidí</div>
                <input 
                  type="number"
                  min="1"
                  value={a.pocetLidi}
                  onChange={(e) => upravitAktivitu(a.id, 'pocetLidi', Number(e.target.value))}
                  className="input"
                />
              </div>
              <div>
                <div className="mobile-label">Pocity</div>
                <select 
                  value={a.emoce}
                  onChange={(e) => upravitAktivitu(a.id, 'emoce', e.target.value)}
                  className="input"
                >
                  <option value="nesnasim">😤 Nesnáším to</option>
                  <option value="neutral">😐 Neutrální</option>
                  <option value="bavi">😊 Baví mě</option>
                </select>
              </div>
              <button 
                onClick={() => smazatAktivitu(a.id)}
                style={{ 
                  background: 'transparent',
                  border: 'none',
                  padding: '8px',
                  cursor: 'pointer',
                  color: '#999',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Smazat"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        
        {/* Step 3: Náklady */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <div className="step-num">3</div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#000' }}>Náklady na nové řešení</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#333' }}>
                Jednorázové náklady (Kč)
              </label>
              <input 
                type="number"
                min="0"
                step="100"
                value={jednorazoveNaklady}
                onChange={(e) => setJednorazoveNaklady(Number(e.target.value))}
                className="input"
                style={{ fontSize: '16px' }}
              />
              <p style={{ fontSize: '12px', color: '#666', margin: '6px 0 0 0' }}>
                Nákup nástroje, nastavení, kurz, konzultace
              </p>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#333' }}>
                Měsíční náklady (Kč)
              </label>
              <input 
                type="number"
                min="0"
                step="50"
                value={mesicniNaklady}
                onChange={(e) => setMesicniNaklady(Number(e.target.value))}
                className="input"
                style={{ fontSize: '16px' }}
              />
              <p style={{ fontSize: '12px', color: '#666', margin: '6px 0 0 0' }}>
                Předplatné, licence, údržba
              </p>
            </div>
          </div>
        </div>
        
        {/* RESULTS */}
        <div style={{ marginTop: '28px' }}>
          
          {/* Hero výsledek */}
          <div style={{ 
            background: '#0415dc',
            color: '#fff',
            borderRadius: '16px',
            padding: '32px 28px',
            marginBottom: '16px'
          }}>
            <div style={{ 
              fontSize: '12px', 
              fontWeight: '700', 
              letterSpacing: '1.5px', 
              marginBottom: '10px', 
              color: '#fccc00'
            }}>
              ROČNÍ ÚSPORA VAŠÍ ORGANIZACE
            </div>
            <div style={{ 
              fontSize: 'clamp(40px, 8vw, 64px)',
              fontWeight: '800',
              lineHeight: '1',
              marginBottom: '10px',
              color: '#fccc00',
              letterSpacing: '-1.5px'
            }}>
              {formatKc(vypocty.usporaRocne)}
            </div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#fff' }}>
              ≈ {formatKc(vypocty.usporaMesicne)} měsíčně · {vypocty.hodinRocne} hodin ročně
            </div>
            
            {vypocty.cistaUsporaRocne > 0 && (
              <div style={{ 
                marginTop: '20px',
                padding: '12px 16px',
                background: '#fccc00',
                color: '#0415dc',
                display: 'inline-block',
                fontWeight: '700',
                fontSize: '14px',
                borderRadius: '8px'
              }}>
                ✓ Čistá úspora po odečtení nákladů: {formatKc(vypocty.cistaUsporaRocne)} / rok
              </div>
            )}
          </div>
          
          {/* Metriky grid */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
            marginBottom: '16px'
          }}>
            <div className="metric-card">
              <Clock size={22} style={{ color: '#0415dc' }} />
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#666', letterSpacing: '1px', marginTop: '10px', textTransform: 'uppercase' }}>
                Ušetřený čas
              </div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#000', marginTop: '4px', letterSpacing: '-1px' }}>
                {vypocty.hodinMesicne} h
              </div>
              <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
                měsíčně · {vypocty.dniUsetreny} prac. dní ročně
              </div>
            </div>
            
            <div className="metric-card">
              <TrendingUp size={22} style={{ color: '#0415dc' }} />
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#666', letterSpacing: '1px', marginTop: '10px', textTransform: 'uppercase' }}>
                Návratnost
              </div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#000', marginTop: '4px', letterSpacing: '-1px' }}>
                {vypocty.navratnostMesice !== null 
                  ? `${vypocty.navratnostMesice} ${mesiceText(vypocty.navratnostMesice)}`
                  : '—'
                }
              </div>
              <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
                {vypocty.navratnostMesice !== null 
                  ? 'do splacení investice'
                  : 'náklady převyšují úsporu'
                }
              </div>
            </div>
            
            <div className="metric-card">
              <Zap size={22} style={{ color: '#0415dc' }} />
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#666', letterSpacing: '1px', marginTop: '10px', textTransform: 'uppercase' }}>
                ROI (ročně)
              </div>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: '800',
                color: vypocty.roi >= 0 ? '#000' : '#dc0415', 
                marginTop: '4px',
                letterSpacing: '-1px'
              }}>
                {vypocty.roi > 0 ? '+' : ''}{vypocty.roi} %
              </div>
              <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
                návratnost za první rok
              </div>
            </div>
            
          </div>
          
          {/* Shrnutí pro vedení */}
          <div className="card">
            <div style={{ 
              display: 'inline-block',
              background: '#fccc00',
              color: '#000',
              padding: '4px 12px',
              fontSize: '11px',
              letterSpacing: '1.5px',
              fontWeight: '700',
              marginBottom: '16px',
              borderRadius: '4px'
            }}>
              SHRNUTÍ PRO VEDENÍ
            </div>
            <h3 style={{ 
              fontSize: '22px',
              margin: '0 0 16px 0',
              color: '#000',
              fontWeight: '700'
            }}>
              Proč to dává smysl:
            </h3>
            <ul style={{ 
              fontSize: '15px',
              lineHeight: '1.7',
              color: '#222',
              paddingLeft: '20px',
              margin: 0
            }}>
              <li style={{ marginBottom: '8px' }}>
                Ušetříme <strong>{vypocty.hodinRocne} hodin ročně</strong>, které můžeme věnovat poslání organizace.
              </li>
              <li style={{ marginBottom: '8px' }}>
                Hodnota ušetřeného času: <strong>{formatKc(vypocty.usporaRocne)} ročně</strong>.
              </li>
              <li>
                {vypocty.navratnostMesice !== null 
                  ? <>Náklady se vrátí za <strong>{vypocty.navratnostMesice} {mesiceText(vypocty.navratnostMesice)}</strong>.</>
                  : <>Náklady jsou vyšší než úspora — zvažte levnější variantu.</>
                }
              </li>
            </ul>
          </div>
        </div>
        
        {/* Footer */}
        <div style={{ 
          textAlign: 'center',
          padding: '24px 0 8px 0',
          color: '#333',
          fontSize: '13px'
        }}>
          Méně papírování, více smysluplné práce. ❤️
        </div>
      </div>
    </div>
  );
}
