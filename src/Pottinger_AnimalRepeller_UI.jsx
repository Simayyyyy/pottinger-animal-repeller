import { useState, useEffect, useRef } from "react";

// Animal Repeller — Interactive UI Demo
// Pöttinger × Kunstuniversität Linz · Summer 2024 · Design by Simay Uslu
// Sized for iPhone 13 (390 × 844)

const GREEN = "#2E6B30";
const GREEN_LIGHT = "#4A9E4E";
const POTTINGER_RED = "#C8102E";

const DeviceIllustration = ({ lightOn, soundOn, flash }) => (
  <svg viewBox="0 0 200 220" width={200} height={220}>
    {/* C-clamp base */}
    <rect x={85} y={168} width={30} height={9} rx={2} fill="#1A1A1A" />
    <rect x={89} y={177} width={6} height={22} rx={1.5} fill="#222" />
    <rect x={105} y={177} width={6} height={22} rx={1.5} fill="#222" />
    <rect x={82} y={197} width={36} height={8} rx={2} fill="#1A1A1A" />
    <circle cx={100} cy={205} r={5} fill="#333" />
    <circle cx={100} cy={205} r={2.5} fill="#555" />
    {/* Swivel */}
    <rect x={94} y={155} width={12} height={16} rx={2} fill="#2A2A2A" />
    <circle cx={100} cy={160} r={4} fill="#333" />
    {/* Body */}
    <rect x={52} y={80} width={96} height={72} rx={8} fill="#1C1C1C" />
    <rect x={54} y={82} width={92} height={68} rx={7} fill="#252525" />
    {/* Solar panel */}
    <rect x={56} y={70} width={88} height={13} rx={3} fill="#1A237E" opacity={0.9} />
    {[0,1,2].map(i=>(
      <line key={i} x1={56+(i+1)*22} y1={70} x2={56+(i+1)*22} y2={83} stroke="#3949AB" strokeWidth={0.7}/>
    ))}
    <line x1={56} y1={76} x2={144} y2={76} stroke="#3949AB" strokeWidth={0.7}/>
    <text x={100} y={79} textAnchor="middle" fill="#7986CB" fontSize={5.5} fontFamily="system-ui">SOLAR</text>
    {/* Speaker grille */}
    <rect x={59} y={89} width={82} height={15} rx={3} fill="#111" />
    {Array.from({length:9}).map((_,i)=>(
      <rect key={i} x={63+i*8.5} y={91.5} width={4.5} height={10} rx={1.2} fill="#1E1E1E"/>
    ))}
    {soundOn && <text x={100} y={100} textAnchor="middle" fill={GREEN_LIGHT} fontSize={5.5} fontFamily="system-ui">))) ULTRASOUND (((</text>}
    {/* LED panel */}
    <rect x={59} y={109} width={82} height={24} rx={3}
      fill={lightOn ? (flash ? "#FFFFFF" : "#E8E8D0") : "#111"}
      style={{transition:"fill 0.08s"}}/>
    {!lightOn && Array.from({length:6}).map((_,i)=>(
      <circle key={i} cx={68+i*11} cy={121} r={3.5} fill="#1E1E1E"/>
    ))}
    {lightOn && <ellipse cx={100} cy={121} rx={42} ry={13} fill="white" opacity={flash?0.35:0.12} style={{filter:"blur(3px)"}}/>}
    {/* Status strip */}
    <rect x={59} y={138} width={82} height={8} rx={2} fill="#111" />
    <circle cx={68} cy={142} r={2.5} fill={lightOn||soundOn ? GREEN_LIGHT : "#333"} style={{transition:"fill 0.3s"}}/>
    <text x={76} y={145} fill={lightOn||soundOn ? GREEN_LIGHT : "#444"} fontSize={5.5} fontFamily="system-ui">
      {lightOn||soundOn ? "ACTIVE" : "STANDBY"}
    </text>
    {/* Sound rings */}
    {soundOn && [1,2,3].map(i=>(
      <ellipse key={i} cx={100} cy={97} rx={9+i*12} ry={4+i*4}
        fill="none" stroke={GREEN_LIGHT} strokeWidth={0.7}
        opacity={0.55-i*0.13} strokeDasharray="3 2"/>
    ))}
    {/* Light beam */}
    {lightOn && (
      <path d="M 59 121 L 28 185 M 141 121 L 172 185"
        stroke={flash?"rgba(255,255,200,0.25)":"rgba(255,255,200,0.08)"}
        strokeWidth={18} strokeLinecap="round" style={{transition:"opacity 0.08s"}}/>
    )}
    {(lightOn||soundOn) && (
      <>
        <text x={22} y={168} fontSize={12} opacity={0.7}>🐇</text>
        <text x={162} y={178} fontSize={10} opacity={0.6}>🐸</text>
      </>
    )}
  </svg>
);

const Toggle = ({ label, sub, active, onToggle, color=GREEN }) => (
  <button onClick={onToggle} style={{
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"13px 16px", borderRadius:12, width:"100%", marginBottom:8,
    border: active ? `2px solid ${color}` : "2px solid #E0E0E0",
    background: active ? "#E8F5E8" : "#F8F8F8", cursor:"pointer",
  }}>
    <div style={{textAlign:"left"}}>
      <div style={{color:active?"#111":"#666", fontSize:14, fontWeight:700, fontFamily:"system-ui"}}>{label}</div>
      {sub && <div style={{color:active?color:"#999", fontSize:11, fontFamily:"system-ui", marginTop:2}}>{sub}</div>}
    </div>
    <div style={{width:44,height:24,borderRadius:12,background:active?color:"#CCCCCC",position:"relative",transition:"background 0.2s",flexShrink:0}}>
      <div style={{position:"absolute",top:2,left:active?22:2,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
    </div>
  </button>
);

export default function AnimalRepellerUI() {
  const [lightOn, setLightOn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [flash, setFlash] = useState(false);
  const [intensity, setIntensity] = useState(70);
  const [detectedAnimal, setDetectedAnimal] = useState(null);
  const flashRef = useRef(null);

  useEffect(() => {
    if (lightOn) {
      flashRef.current = setInterval(() => setFlash(f => !f), 380);
    } else { clearInterval(flashRef.current); setFlash(false); }
    return () => clearInterval(flashRef.current);
  }, [lightOn]);

  useEffect(() => {
    if (!lightOn && !soundOn) { setDetectedAnimal(null); return; }
    const animals = ["Rabbit","Frog","Squirrel","Partridge","Hare"];
    const t = setTimeout(() => {
      setDetectedAnimal(animals[Math.floor(Math.random()*animals.length)]);
      setTimeout(() => setDetectedAnimal(null), 2500);
    }, 2800);
    return () => clearTimeout(t);
  }, [lightOn, soundOn]);

  const isActive = lightOn || soundOn;

  // iPhone 13: 390 × 844
  return (
    <div style={{
      minHeight:"100vh", background:"#FFFFFF",
      display:"flex", alignItems:"center", justifyContent:"center",
      fontFamily:"system-ui,-apple-system,sans-serif", padding:"32px 20px",
    }}>
      <style>{`
        @keyframes pulse{0%,100%{opacity:0.4;}50%{opacity:1;}}
        @keyframes ripple{0%{opacity:0.7;transform:translate(-50%,-50%) scale(0.5);}100%{opacity:0;transform:translate(-50%,-50%) scale(2.2);}}
      `}</style>

      {/* iPhone 13 shell */}
      <div style={{
        width:390, height:844,
        background:"#111",
        borderRadius:54,
        boxShadow:"0 40px 120px rgba(0,0,0,0.25), inset 0 0 0 1.5px #3A3A3A, 0 0 0 10px #1C1C1C, 0 0 0 11px #3A3A3A",
        position:"relative", overflow:"hidden",
        display:"flex", flexDirection:"column",
      }}>
        {/* Side buttons (decorative) */}
        <div style={{position:"absolute",left:-3,top:140,width:3,height:32,background:"#2A2A2A",borderRadius:"2px 0 0 2px"}}/>
        <div style={{position:"absolute",left:-3,top:190,width:3,height:56,background:"#2A2A2A",borderRadius:"2px 0 0 2px"}}/>
        <div style={{position:"absolute",left:-3,top:260,width:3,height:56,background:"#2A2A2A",borderRadius:"2px 0 0 2px"}}/>
        <div style={{position:"absolute",right:-3,top:180,width:3,height:80,background:"#2A2A2A",borderRadius:"0 2px 2px 0"}}/>

        {/* Screen */}
        <div style={{
          flex:1, background:"#FFFFFF",
          borderRadius:48, margin:2,
          overflow:"hidden", display:"flex", flexDirection:"column",
          position:"relative",
        }}>
          {/* Notch */}
          <div style={{
            position:"absolute", top:0, left:"50%", transform:"translateX(-50%)",
            width:148, height:33, background:"#111", borderRadius:"0 0 22px 22px",
            zIndex:10, display:"flex", alignItems:"center", justifyContent:"center", gap:8,
          }}>
            <div style={{width:10,height:10,borderRadius:"50%",background:"#222"}}/>
            <div style={{width:42,height:10,borderRadius:5,background:"#1A1A1A"}}/>
          </div>

          {/* Status bar */}
          <div style={{
            display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"14px 24px 0", paddingTop:44,
          }}>
            <span style={{color:"#111",fontSize:13,fontWeight:600,fontFamily:"system-ui"}}>9:41</span>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <span style={{color:"#111",fontSize:11}}>●●●●</span>
              <span style={{color:"#111",fontSize:11}}>WiFi</span>
              <span style={{color:"#111",fontSize:11}}>🔋</span>
            </div>
          </div>

          {/* App header */}
          <div style={{padding:"12px 20px 10px", borderBottom:"1px solid #E0E0E0"}}>
            <div style={{color:GREEN, fontSize:16, fontWeight:800, letterSpacing:2}}>ANIMAL REPELLER</div>
            <div style={{color:"#888", fontSize:10, letterSpacing:1.5, marginTop:1}}>PÖTTINGER LANDTECHNIK · PRODUCT 2</div>
          </div>

          {/* Scrollable content */}
          <div style={{flex:1, overflowY:"auto", padding:"0 20px 32px"}}>

            {/* Status badge */}
            <div style={{
              display:"flex", alignItems:"center", justifyContent:"center",
              marginTop:12, marginBottom:4,
            }}>
              <div style={{
                display:"inline-flex", alignItems:"center", gap:6,
                padding:"5px 14px", borderRadius:20,
                background: isActive ? "#E8F5E8" : "#F5F5F5",
                border:`1px solid ${isActive ? GREEN : "#E0E0E0"}`,
                transition:"all 0.3s",
              }}>
                <div style={{
                  width:7,height:7,borderRadius:"50%",
                  background:isActive?GREEN_LIGHT:"#BBBBBB",
                  boxShadow:isActive?`0 0 6px ${GREEN_LIGHT}`:"none",
                  animation:isActive?"pulse 1.2s ease-in-out infinite":"none",
                }}/>
                <span style={{fontSize:11,fontWeight:700,color:isActive?GREEN:"#999",letterSpacing:1,fontFamily:"system-ui"}}>
                  {isActive?"ACTIVE":"STANDBY"}
                </span>
              </div>
            </div>

            {/* Device illustration */}
            <div style={{display:"flex",justifyContent:"center",position:"relative",marginBottom:4}}>
              {soundOn && [0,0.5,1].map((delay,i)=>(
                <div key={i} style={{
                  position:"absolute", top:"35%", left:"50%",
                  width:38+i*38, height:38+i*38, borderRadius:"50%",
                  border:`1.5px solid ${GREEN_LIGHT}`,
                  animation:`ripple 1.8s ${delay}s ease-out infinite`, opacity:0.5,
                }}/>
              ))}
              <DeviceIllustration lightOn={lightOn} soundOn={soundOn} flash={flash}/>
            </div>

            {/* Animal detected */}
            <div style={{
              padding:"8px 14px", borderRadius:10, marginBottom:10,
              background:detectedAnimal?"#FFF0F0":"#F5F5F5",
              border:detectedAnimal?`1px solid ${POTTINGER_RED}`:"1px solid #E0E0E0",
              display:"flex", alignItems:"center", gap:8, transition:"all 0.3s",
            }}>
              <div style={{width:7,height:7,borderRadius:"50%",background:detectedAnimal?POTTINGER_RED:"#BBBBBB",animation:detectedAnimal?"pulse 0.6s ease-in-out infinite":"none"}}/>
              <span style={{fontSize:11,fontWeight:600,letterSpacing:0.5,color:detectedAnimal?POTTINGER_RED:"#999"}}>
                {detectedAnimal ? `⚠ DETECTED: ${detectedAnimal.toUpperCase()}` : "NO ANIMAL DETECTED"}
              </span>
            </div>

            {/* Toggles */}
            <Toggle label="Strobe Light" sub="White LED flash · disorients wildlife" active={lightOn} onToggle={()=>setLightOn(l=>!l)}/>
            <Toggle label="Ultrasonic Sound" sub="Inaudible to humans · repels animals" active={soundOn} onToggle={()=>setSoundOn(s=>!s)}/>

            {/* Intensity */}
            <div style={{padding:"12px 16px",borderRadius:12,border:"2px solid #E0E0E0",background:"#F8F8F8",marginBottom:8}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{color:soundOn?"#333":"#999",fontSize:13,fontWeight:600,fontFamily:"system-ui"}}>Sound Intensity</span>
                <span style={{color:soundOn?GREEN:"#BBBBBB",fontSize:13,fontWeight:700,fontFamily:"system-ui"}}>{intensity}%</span>
              </div>
              <input type="range" min={20} max={100} value={intensity}
                onChange={e=>setIntensity(Number(e.target.value))}
                disabled={!soundOn}
                style={{width:"100%",accentColor:GREEN,cursor:soundOn?"pointer":"not-allowed",opacity:soundOn?1:0.4}}/>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
                <span style={{fontSize:10,color:"#999",fontFamily:"system-ui"}}>LOW</span>
                <span style={{fontSize:10,color:"#999",fontFamily:"system-ui"}}>MAX</span>
              </div>
            </div>

            {/* Info strip */}
            <div style={{padding:"9px 14px",borderRadius:10,background:"#F0F7F0",border:`1px solid ${GREEN}50`,display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:5,height:5,borderRadius:"50%",background:GREEN_LIGHT,flexShrink:0}}/>
              <span style={{fontSize:11,color:GREEN,fontFamily:"system-ui"}}>Solar-powered · C-clamp mount · ISOBUS compatible</span>
            </div>
          </div>

          {/* Home indicator */}
          <div style={{display:"flex",justifyContent:"center",paddingBottom:8,paddingTop:4}}>
            <div style={{width:130,height:5,borderRadius:3,background:"#CCCCCC"}}/>
          </div>
        </div>
      </div>
    </div>
  );
}
