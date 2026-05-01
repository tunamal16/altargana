import { useState, useRef, useEffect } from "react";

const INITIAL_PASSWORD = "admin1234";

const DEFAULT_CATEGORIES = [
  { id:"huuhdiin_huvtsas",      label:"Хүүхдийн хувцас",                    emoji:"👶", color:"#FFF0F5", accent:"#E8A0B4" },
  { id:"jiremsen",              label:"Жирэмсэн & хөхүүл ээжүүдийн хувцас", emoji:"🤱", color:"#FFF5E6", accent:"#F0B070" },
  { id:"huuhdiin_buteegdekhun", label:"Хүүхдийн бүтээгдэхүүн",             emoji:"🧸", color:"#F0F8FF", accent:"#7BB8D4" },
  { id:"tsetserleg",            label:"Цэцэрлэгийн хэрэгсэл",               emoji:"🎒", color:"#F0FFF4", accent:"#6DBF82" },
  { id:"erul_khool_beldets",    label:"Эрүүл хоол – хоолны бэлдэц",         emoji:"🥕", color:"#FFFBF0", accent:"#D4A840" },
  { id:"erul_khool_bekhan",     label:"Эрүүл хоол – бэлэн бүтээгдэхүүн",   emoji:"🍼", color:"#F5FFF0", accent:"#88C870" },
  { id:"online_surgalt",        label:"Онлайн сургалт",                      emoji:"💻", color:"#F8F0FF", accent:"#A080D0" },
];

const COLOR_PRESETS = [
  { color:"#FFF0F5", accent:"#E8A0B4", name:"Ягаан"  },
  { color:"#FFF5E6", accent:"#F0B070", name:"Улбар"  },
  { color:"#F0F8FF", accent:"#7BB8D4", name:"Цэнхэр" },
  { color:"#F0FFF4", accent:"#6DBF82", name:"Ногоон" },
  { color:"#FFFBF0", accent:"#D4A840", name:"Шар"    },
  { color:"#F8F0FF", accent:"#A080D0", name:"Нил"    },
  { color:"#FFF0F0", accent:"#E07070", name:"Улаан"  },
  { color:"#F0FFFF", accent:"#50B8B8", name:"Бирюз"  },
];

const DAYS = ["Даваа","Мягмар","Лхагва","Пүрэв","Баасан","Бямба","Ням"];
const EMPTY_HOURS = DAYS.map(d => ({ day:d, open:"09:00", close:"18:00", closed:false }));

const SAMPLE_STORES = [
  { id:1, name:"Нарны Дэлгүүр",               category:"huuhdiin_huvtsas",      tags:["хүүхдийн хувцас","ромпер"],         address:"Сүхбаатар дүүрэг, Энхтайвны өргөн чөлөө 15", phone:"+976 9911 2233", web:"https://example.mn",   map:"https://maps.google.com", fb:"https://facebook.com", description:"0-8 насны хүүхдийн дулаан, чанартай хувцас", order:1, ad:false, adLabel:"", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"10:00", close:"20:00", closed:i===6 })) },
  { id:2, name:"Ачаалал Эх Хүүхдийн Дэлгүүр", category:"jiremsen",             tags:["жирэмсний хувцас","nursing bra"],   address:"Баянгол дүүрэг, Их дэлгүүрийн гудамж 3",     phone:"+976 9922 4455", web:"",                     map:"https://maps.google.com", fb:"https://facebook.com", description:"Жирэмсэн болон хөхүүл ээжүүдэд зориулсан тав тухтай хувцас", order:2, ad:false, adLabel:"", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"09:00", close:"19:00", closed:i===6 })) },
  { id:3, name:"Баяр Baby Shop",               category:"huuhdiin_buteegdekhun", tags:["тоглоом","baby care"],              address:"Чингэлтэй дүүрэг, Нарны зам 7",               phone:"+976 8800 1122", web:"https://bayarbaby.mn", map:"https://maps.google.com", fb:"",                     description:"Хүүхдэд зориулсан аюулгүй тоглоом, арчилгааны бүтээгдэхүүн", order:3, ad:true,  adLabel:"Онцлох дэлгүүр", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"10:00", close:"21:00", closed:false })) },
  { id:4, name:"Мөнх Цэцэрлэг Хэрэгсэл",     category:"tsetserleg",            tags:["цэцэрлэгийн цүнх","дэвтэр"],       address:"Хан-Уул дүүрэг, Зайсан тосгон, 21-р байр",   phone:"+976 9933 6677", web:"",                     map:"https://maps.google.com", fb:"https://facebook.com", description:"Цэцэрлэгийн хүүхдүүдэд шаардлагатай бүхий л хэрэгслүүд", order:4, ad:false, adLabel:"", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"09:00", close:"18:00", closed:i===6 })) },
  { id:5, name:"Органик Эх Хоол",              category:"erul_khool_beldets",    tags:["органик хоол","хүүхдийн хоол"],    address:"Сүхбаатар дүүрэг, Бага тойруу 14",            phone:"+976 9944 8800", web:"https://example.mn",   map:"",                        fb:"https://facebook.com", description:"Байгалийн гаралтай, химийн бодисгүй хоолны бэлдэц", order:5, ad:false, adLabel:"", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"08:00", close:"20:00", closed:false })) },
  { id:6, name:"Эрүүл Цаг Бэлэн Хоол",        category:"erul_khool_bekhan",     tags:["бэлэн хоол","пюре"],               address:"Баянзүрх дүүрэг, 16-р хороо",                 phone:"+976 9955 3300", web:"",                     map:"https://maps.google.com", fb:"",                     description:"Хүүхдэд зориулсан бэлэн, эрүүл пюре болон хоол", order:6, ad:false, adLabel:"", active:true, image:"", hours: DAYS.map((d,i)=>({ day:d, open:"10:00", close:"19:00", closed:i===6 })) },
  { id:7, name:"Онлайн Ээжийн Академи",        category:"online_surgalt",        tags:["онлайн сургалт","parenting"],      address:"Онлайн – Улаанбаатар",                         phone:"+976 9966 1122", web:"https://example.mn",   map:"",                        fb:"https://facebook.com", description:"Жирэмсэн эхчүүд болон залуу ээжүүдэд зориулсан онлайн хичээлүүд", order:7, ad:true,  adLabel:"Шинэ сургалт", active:true, image:"", hours: DAYS.map(d=>({ day:d, open:"08:00", close:"22:00", closed:false })) },
];

const DEFAULT_SITE = {
  title:    "Ээж & Хүүхдийн Лавлах",
  subtitle: "Монголд хүүхэд, жирэмсэн болон хөхүүл ээжүүдэд зориулсан дэлгүүр, бүтээгдэхүүн, сургалтыг хайх",
  bannerActive: false,
  bannerImage:  "",
  bannerLink:   "",
  bannerCaption:"",
};

// ── Utilities ──────────────────────────────────────────────────────────────────
function makeId() { return "id_" + Date.now() + "_" + Math.random().toString(36).slice(2,6); }

function getCatFrom(cats, id) {
  return cats.find(c => c.id === id) || { label:"Бусад", emoji:"🏪", color:"#F8F8F8", accent:"#888" };
}

function scoreStore(s, q, cats) {
  if (!q) return 1;
  const ql = q.toLowerCase();
  let sc = 0;
  if (s.name.toLowerCase().includes(ql)) sc += 12;
  if (getCatFrom(cats, s.category).label.toLowerCase().includes(ql)) sc += 8;
  if (s.tags.some(t => t.toLowerCase().includes(ql))) sc += 7;
  if ((s.description||"").toLowerCase().includes(ql)) sc += 4;
  if ((s.address||"").toLowerCase().includes(ql)) sc += 2;
  return sc;
}

// Returns { isOpen, label, color } based on current time and store hours
function getOpenStatus(hours) {
  if (!hours || hours.length === 0) return { isOpen: null, label: "Цаг тодорхойгүй", color: "#A0A0A0" };
  const now  = new Date();
  const dow  = now.getDay(); // 0=Sun,1=Mon...
  // Align: DAYS[0]=Даваа(Mon=1)...DAYS[5]=Бямба(Sat=6),DAYS[6]=Ням(Sun=0)
  const idx  = dow === 0 ? 6 : dow - 1;
  const h    = hours[idx];
  if (!h || h.closed) return { isOpen: false, label: "Өнөөдөр амарна", color: "#E07070" };
  const [oh, om] = h.open.split(":").map(Number);
  const [ch, cm] = h.close.split(":").map(Number);
  const mins = now.getHours() * 60 + now.getMinutes();
  const openM  = oh * 60 + om;
  const closeM = ch * 60 + cm;
  if (mins >= openM && mins < closeM) {
    const left = closeM - mins;
    if (left <= 60) return { isOpen: true,  label: `Хаахад ${left} мин үлдсэн`, color: "#E8A000" };
    return { isOpen: true, label: `Нээлттэй · ${h.open}–${h.close}`, color: "#3A9A5A" };
  }
  if (mins < openM) return { isOpen: false, label: `${h.open} цагт нээнэ`, color: "#E07070" };
  return { isOpen: false, label: "Хаагдсан", color: "#E07070" };
}

function HL({ text, q }) {
  if (!q || !text) return <span>{text}</span>;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi");
  return <span>{text.split(re).map((p,i) => re.test(p) ? <mark key={i} style={{background:"#FFE066",borderRadius:2,padding:"0 1px"}}>{p}</mark> : p)}</span>;
}

// Read file as base64
function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload  = e => res(e.target.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

// ── Image Uploader ─────────────────────────────────────────────────────────────
function ImageUploader({ value, onChange, label="Зураг оруулах", aspect="landscape" }) {
  const ref = useRef();
  const height = aspect === "banner" ? 120 : 90;
  const handleFile = async (file) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { alert("Зургийн хэмжээ 3MB-аас хэтрэхгүй байна"); return; }
    const url = await readFileAsDataURL(file);
    onChange(url);
  };
  return (
    <div>
      <div
        onClick={() => ref.current.click()}
        onDragOver={e => { e.preventDefault(); }}
        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
        style={{ border:"2px dashed #E8D8E0", borderRadius:10, overflow:"hidden", cursor:"pointer", background:"#FFF8FB", minHeight:height, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:6, position:"relative" }}
      >
        {value ? (
          <>
            <img src={value} alt="preview" style={{ width:"100%", height:height, objectFit:"cover", display:"block" }} />
            <button
              onClick={e => { e.stopPropagation(); onChange(""); }}
              style={{ position:"absolute", top:6, right:6, background:"rgba(0,0,0,0.55)", border:"none", color:"#fff", borderRadius:"50%", width:24, height:24, cursor:"pointer", fontSize:14, lineHeight:"24px", textAlign:"center" }}
            >×</button>
          </>
        ) : (
          <>
            <span style={{ fontSize:28 }}>📷</span>
            <span style={{ fontSize:12, color:"#A0708A" }}>{label}</span>
            <span style={{ fontSize:11, color:"#C0A0B0" }}>JPG / PNG · хамгийн ихдээ 3MB</span>
          </>
        )}
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display:"none" }} onChange={e => handleFile(e.target.files[0])} />
    </div>
  );
}

// ── Hours Editor ───────────────────────────────────────────────────────────────
function HoursEditor({ value, onChange }) {
  const set = (i, k, v) => {
    const next = value.map((h,j) => j===i ? {...h,[k]:v} : h);
    onChange(next);
  };
  const inp = { borderRadius:6, border:"1px solid #E8D8E0", padding:"5px 8px", fontSize:13, background:"#fff", fontFamily:"inherit", outline:"none" };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
      {value.map((h,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:12, width:58, color:"#7A6070", fontWeight:600 }}>{h.day}</span>
          {h.closed ? (
            <span style={{ fontSize:12, color:"#C0A0B0", flex:1 }}>Амарна</span>
          ) : (
            <>
              <input type="time" value={h.open}  onChange={e=>set(i,"open",e.target.value)}  style={{...inp,width:90}} />
              <span style={{ fontSize:12, color:"#A0708A" }}>–</span>
              <input type="time" value={h.close} onChange={e=>set(i,"close",e.target.value)} style={{...inp,width:90}} />
            </>
          )}
          <label style={{ display:"flex", alignItems:"center", gap:4, marginLeft:"auto", cursor:"pointer" }}>
            <input type="checkbox" checked={h.closed} onChange={e=>set(i,"closed",e.target.checked)} />
            <span style={{ fontSize:11, color:"#A0708A" }}>Амарна</span>
          </label>
        </div>
      ))}
    </div>
  );
}

// ── Hours Display (public) ─────────────────────────────────────────────────────
function HoursDisplay({ hours }) {
  const [open, setOpen] = useState(false);
  const status = getOpenStatus(hours);
  if (!hours || hours.length === 0) return null;
  return (
    <div>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", userSelect:"none" }}
      >
        <span style={{ width:8, height:8, borderRadius:"50%", background:status.isOpen===true?"#3A9A5A":status.isOpen===false?"#E07070":"#A0A0A0", display:"inline-block" }} />
        <span style={{ fontSize:12, color:status.color, fontWeight:600 }}>{status.label}</span>
        <span style={{ fontSize:11, color:"#A0A0A0", marginLeft:"auto" }}>{open?"▲":"▼"} цагийн хуваарь</span>
      </div>
      {open && (
        <div style={{ marginTop:8, background:"#FFF8FB", borderRadius:8, border:"1px solid #F0E0E8", padding:"10px 14px", display:"flex", flexDirection:"column", gap:3 }}>
          {hours.map((h,i) => {
            const now = new Date();
            const dow = now.getDay();
            const todayIdx = dow===0?6:dow-1;
            const isToday = i===todayIdx;
            return (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:12, color: h.closed?"#C0A0B0":"#5A4A55", fontWeight:isToday?700:400, background:isToday?"#FFF0F8":"transparent", padding:"2px 4px", borderRadius:4 }}>
                <span>{h.day}</span>
                <span>{h.closed ? "Амарна" : `${h.open} – ${h.close}`}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Store Card ─────────────────────────────────────────────────────────────────
function StoreCard({ store, q, cats }) {
  const cat = getCatFrom(cats, store.category);
  return (
    <div style={{ background:"#fff", borderRadius:18, border:store.ad?`2px solid ${cat.accent}`:"1.5px solid #F0E8EE", overflow:"hidden", display:"flex", flexDirection:"column", position:"relative", boxShadow:store.ad?`0 4px 24px ${cat.accent}33`:"0 2px 12px #f0e8ee66" }}>
      {store.ad && store.adLabel && (
        <div style={{ position:"absolute", top:10, left:12, zIndex:2, background:cat.accent, color:"#fff", fontSize:11, fontWeight:700, padding:"2px 12px", borderRadius:99 }}>{store.adLabel}</div>
      )}
      {/* Image or placeholder */}
      {store.image ? (
        <img src={store.image} alt={store.name} style={{ width:"100%", height:160, objectFit:"cover", display:"block" }} />
      ) : (
        <div style={{ width:"100%", height:80, background:`linear-gradient(135deg,${cat.color},${cat.accent}22)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36 }}>{cat.emoji}</div>
      )}
      <div style={{ padding:"14px 18px", display:"flex", flexDirection:"column", gap:10, flex:1 }}>
        <div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#2D1B2E", lineHeight:1.3 }}><HL text={store.name} q={q}/></div>
          <div style={{ fontSize:11, color:cat.accent, fontWeight:600, marginTop:2 }}>{cat.label}</div>
        </div>
        {store.description && <div style={{ fontSize:13, color:"#7A6070", lineHeight:1.6 }}><HL text={store.description} q={q}/></div>}
        {store.address && <div style={{ display:"flex", gap:6, alignItems:"flex-start", fontSize:13, color:"#5A4A55" }}><span>📍</span><HL text={store.address} q={q}/></div>}
        {store.phone   && <div style={{ display:"flex", gap:6, alignItems:"center",    fontSize:13, color:"#5A4A55" }}><span>📞</span><span>{store.phone}</span></div>}
        {store.hours   && <HoursDisplay hours={store.hours}/>}
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {store.tags.slice(0,5).map((t,i) => <span key={i} style={{ fontSize:11, padding:"2px 9px", borderRadius:99, background:cat.color, color:cat.accent, fontWeight:600 }}><HL text={t} q={q}/></span>)}
        </div>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {store.web && <a href={store.web} target="_blank" rel="noreferrer" style={{ fontSize:12, padding:"5px 11px", borderRadius:8, border:`1px solid ${cat.accent}55`, color:cat.accent, textDecoration:"none", background:cat.color, fontWeight:600 }}>🌐 Вэб сайт</a>}
          {store.map && <a href={store.map} target="_blank" rel="noreferrer" style={{ fontSize:12, padding:"5px 11px", borderRadius:8, border:"1px solid #ccc", color:"#666", textDecoration:"none", background:"#F8F8F8", fontWeight:600 }}>🗺 Газрын зураг</a>}
          {store.fb  && <a href={store.fb}  target="_blank" rel="noreferrer" style={{ fontSize:12, padding:"5px 11px", borderRadius:8, border:"1px solid #1877F255", color:"#1877F2", textDecoration:"none", background:"#EEF4FF", fontWeight:600 }}>📘 Facebook</a>}
        </div>
      </div>
    </div>
  );
}

// ── Store Form ─────────────────────────────────────────────────────────────────
function StoreForm({ initial, cats, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = { borderRadius:8, border:"1.5px solid #E8D8E0", padding:"8px 12px", fontSize:14, width:"100%", background:"#FFF8FB", color:"#2D1B2E", outline:"none", fontFamily:"inherit", boxSizing:"border-box" };
  const lbl = { fontSize:12, fontWeight:700, color:"#A0708A", marginBottom:4, display:"block", letterSpacing:0.4 };
  const row = { display:"flex", flexDirection:"column", gap:4 };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      {/* Image */}
      <div style={row}>
        <label style={lbl}>Дэлгүүрийн зураг</label>
        <ImageUploader value={form.image||""} onChange={v=>set("image",v)} label="Дэлгүүрийн зураг оруулах (JPG/PNG, 3MB хүртэл)"/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <div style={row}><label style={lbl}>Дэлгүүрийн нэр *</label><input style={inp} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Дэлгүүрийн нэр"/></div>
        <div style={row}><label style={lbl}>Ангилал *</label>
          <select style={inp} value={form.category} onChange={e=>set("category",e.target.value)}>
            {cats.map(c=><option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
          </select>
        </div>
      </div>
      <div style={row}><label style={lbl}>Тайлбар</label><textarea style={{...inp,minHeight:60,resize:"vertical"}} value={form.description} onChange={e=>set("description",e.target.value)} placeholder="Дэлгүүрийн тухай товч мэдээлэл"/></div>
      <div style={row}><label style={lbl}>Хайлтын түлхүүр үгс (таслалаар)</label><input style={inp} value={form.tags} onChange={e=>set("tags",e.target.value)} placeholder="хүүхдийн хувцас, ромпер, дулаан хувцас"/></div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <div style={row}><label style={lbl}>Хаяг</label><input style={inp} value={form.address} onChange={e=>set("address",e.target.value)} placeholder="Дүүрэг, хороо, байрны дугаар"/></div>
        <div style={row}><label style={lbl}>Утасны дугаар</label><input style={inp} value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+976 9911 2233"/></div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
        <div style={row}><label style={lbl}>Вэб сайт</label><input style={inp} value={form.web} onChange={e=>set("web",e.target.value)} placeholder="https://..."/></div>
        <div style={row}><label style={lbl}>Google Maps</label><input style={inp} value={form.map} onChange={e=>set("map",e.target.value)} placeholder="https://maps.google.com/..."/></div>
        <div style={row}><label style={lbl}>Facebook</label><input style={inp} value={form.fb} onChange={e=>set("fb",e.target.value)} placeholder="https://facebook.com/..."/></div>
      </div>
      {/* Hours */}
      <div style={row}>
        <label style={lbl}>Цагийн хуваарь</label>
        <div style={{ background:"#FFF8FB", border:"1.5px solid #E8D8E0", borderRadius:10, padding:"12px 14px" }}>
          <HoursEditor value={form.hours||EMPTY_HOURS} onChange={v=>set("hours",v)}/>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"80px 1fr 1fr 1fr", gap:14, alignItems:"start" }}>
        <div style={row}><label style={lbl}>Эрэмбэ</label><input style={inp} type="number" value={form.order} onChange={e=>set("order",Number(e.target.value))}/></div>
        <div style={row}><label style={lbl}>Идэвхтэй</label><label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", marginTop:4 }}><input type="checkbox" checked={form.active} onChange={e=>set("active",e.target.checked)}/><span style={{fontSize:13}}>{form.active?"Тийм":"Үгүй"}</span></label></div>
        <div style={row}><label style={lbl}>Зар</label><label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", marginTop:4 }}><input type="checkbox" checked={form.ad} onChange={e=>set("ad",e.target.checked)}/><span style={{fontSize:13}}>{form.ad?"Тийм":"Үгүй"}</span></label></div>
        <div style={row}><label style={lbl}>Зарын шошго</label><input style={{...inp,opacity:form.ad?1:0.4}} value={form.adLabel} onChange={e=>set("adLabel",e.target.value)} disabled={!form.ad} placeholder="Онцлох дэлгүүр"/></div>
      </div>
      <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:4 }}>
        <button onClick={onCancel} style={{ padding:"9px 20px", borderRadius:10, border:"1.5px solid #E8D8E0", background:"#FFF", color:"#7A6070", fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>Цуцлах</button>
        <button onClick={()=>onSave({...form, tags:typeof form.tags==="string"?form.tags.split(",").map(t=>t.trim()).filter(Boolean):form.tags})} style={{ padding:"9px 24px", borderRadius:10, border:"none", background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Хадгалах ✓</button>
      </div>
    </div>
  );
}

// ── Category Manager ───────────────────────────────────────────────────────────
function CategoryManager({ cats, onCatsChange, stores }) {
  const EMPTY = { label:"", emoji:"🏪", color:"#FFF0F5", accent:"#E8A0B4" };
  const [mode, setMode] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const setF = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = { borderRadius:8, border:"1.5px solid #E8D8E0", padding:"9px 13px", fontSize:14, background:"#fff", color:"#2D1B2E", outline:"none", fontFamily:"inherit", boxSizing:"border-box" };
  const lbl = { fontSize:12, fontWeight:700, color:"#A0708A", marginBottom:5, display:"block", letterSpacing:0.4 };

  const save = () => {
    if (!form.label.trim()) { alert("Ангилалын нэр оруулна уу"); return; }
    if (mode==="add") onCatsChange([...cats, { id:makeId(), ...form }]);
    else onCatsChange(cats.map(c=>c.id===mode?{...c,...form}:c));
    setMode(null);
  };
  const del = id => {
    const n = stores.filter(s=>s.category===id).length;
    if (n>0 && !window.confirm(`Энэ ангилалд ${n} дэлгүүр байна. Устгах уу?`)) return;
    onCatsChange(cats.filter(c=>c.id!==id));
  };

  const InlineForm = () => (
    <div style={{ background:"#FFF5F8", border:"1.5px solid #F0C0D0", borderRadius:14, padding:20, marginBottom:12 }}>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#2D1B2E", marginBottom:16 }}>
        {mode==="add"?"Шинэ ангилал нэмэх":"Ангилал засварлах"}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 90px", gap:12, marginBottom:14 }}>
        <div><label style={lbl}>Ангилалын нэр *</label><input style={{...inp,width:"100%"}} value={form.label} onChange={e=>setF("label",e.target.value)} placeholder="Жишээ: Эхийн сувилал"/></div>
        <div><label style={lbl}>Emoji</label><input style={{...inp,width:"100%",textAlign:"center",fontSize:22}} value={form.emoji} onChange={e=>setF("emoji",e.target.value)}/></div>
      </div>
      <div style={{ marginBottom:14 }}>
        <label style={lbl}>Өнгө</label>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
          {COLOR_PRESETS.map((p,i)=>(
            <button key={i} onClick={()=>setForm(f=>({...f,color:p.color,accent:p.accent}))} title={p.name}
              style={{ width:34, height:34, borderRadius:"50%", background:p.color, border:`2.5px solid ${form.color===p.color?p.accent:p.accent+"55"}`, cursor:"pointer", fontSize:13, color:p.accent, fontWeight:700 }}>
              {form.color===p.color?"✓":""}
            </button>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:12, color:"#A0708A" }}>Урьдчилан:</span>
          <span style={{ padding:"5px 16px", borderRadius:99, background:form.color, color:form.accent, fontSize:13, fontWeight:700, border:`1.5px solid ${form.accent}44` }}>{form.emoji} {form.label||"Ангилал"}</span>
        </div>
      </div>
      <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
        <button onClick={()=>setMode(null)} style={{ padding:"8px 18px", borderRadius:9, border:"1.5px solid #E8D8E0", background:"#fff", color:"#7A6070", fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>Цуцлах</button>
        <button onClick={save} style={{ padding:"8px 22px", borderRadius:9, border:"none", background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Хадгалах ✓</button>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ fontSize:13, color:"#A0708A" }}>Нийт <b>{cats.length}</b> ангилал</div>
        <button onClick={()=>{setForm({...EMPTY});setMode("add");}} style={{ padding:"9px 20px", borderRadius:10, background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", border:"none", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>+ Ангилал нэмэх</button>
      </div>
      {mode==="add" && <InlineForm/>}
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {cats.map(cat=>{
          const count = stores.filter(s=>s.category===cat.id).length;
          if (mode===cat.id) return <div key={cat.id}><InlineForm/></div>;
          return (
            <div key={cat.id} style={{ background:"#fff", border:"1.5px solid #F0E0E8", borderRadius:12, padding:"12px 16px", display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:42, height:42, minWidth:42, borderRadius:12, background:cat.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{cat.emoji}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14, color:"#2D1B2E" }}>{cat.label}</div>
                <div style={{ fontSize:12, color:"#A0708A", marginTop:2 }}><span style={{ padding:"1px 10px", borderRadius:99, background:cat.color, color:cat.accent, fontWeight:700 }}>{cat.emoji} жишээ</span> <span style={{marginLeft:6}}>{count} дэлгүүр</span></div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <button onClick={()=>{setForm({label:cat.label,emoji:cat.emoji,color:cat.color,accent:cat.accent});setMode(cat.id);}} style={{ padding:"5px 14px", borderRadius:7, border:"1px solid #E8D8E0", background:"#FFF8FB", color:"#7A6070", fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Засах</button>
                <button onClick={()=>del(cat.id)} style={{ padding:"5px 12px", borderRadius:7, border:"1px solid #F0C0C0", background:"#FFF5F5", color:"#C06060", fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Устгах</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Site Settings Tab ──────────────────────────────────────────────────────────
function SiteSettingsTab({ site, onSiteChange }) {
  const [form, setForm] = useState(site);
  const setF = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = { borderRadius:8, border:"1.5px solid #E8D8E0", padding:"9px 13px", fontSize:14, width:"100%", background:"#FFF8FB", color:"#2D1B2E", outline:"none", fontFamily:"inherit", boxSizing:"border-box" };
  const lbl = { fontSize:12, fontWeight:700, color:"#A0708A", marginBottom:5, display:"block", letterSpacing:0.4 };
  const row = { display:"flex", flexDirection:"column", gap:4 };
  const saved = JSON.stringify(form)===JSON.stringify(site);
  return (
    <div style={{ maxWidth:600 }}>
      <div style={{ background:"#fff", border:"1.5px solid #F0E0E8", borderRadius:16, padding:28, display:"flex", flexDirection:"column", gap:18 }}>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#2D1B2E" }}>🌐 Сайтын тохиргоо</div>

        <div style={row}><label style={lbl}>Сайтын гарчиг</label><input style={inp} value={form.title} onChange={e=>setF("title",e.target.value)} placeholder="Ээж & Хүүхдийн Лавлах"/></div>
        <div style={row}><label style={lbl}>Сайтын тайлбар (hero дэх бичвэр)</label><textarea style={{...inp,minHeight:70,resize:"vertical"}} value={form.subtitle} onChange={e=>setF("subtitle",e.target.value)}/></div>

        {/* Banner */}
        <div style={{ borderTop:"1.5px dashed #F0D8E0", paddingTop:18 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
            <div style={{ fontWeight:700, fontSize:14, color:"#2D1B2E" }}>📢 Hero зар (banner)</div>
            <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
              <input type="checkbox" checked={form.bannerActive} onChange={e=>setF("bannerActive",e.target.checked)}/>
              <span style={{ fontSize:13, color:"#5A4A55" }}>{form.bannerActive?"Идэвхтэй":"Идэвхгүй"}</span>
            </label>
          </div>
          <div style={{ opacity:form.bannerActive?1:0.4, pointerEvents:form.bannerActive?"auto":"none", display:"flex", flexDirection:"column", gap:12 }}>
            <div style={row}><label style={lbl}>Banner зураг</label><ImageUploader value={form.bannerImage} onChange={v=>setF("bannerImage",v)} label="Banner зураг оруулах (1200×300 хамгийн тохиромжтой)" aspect="banner"/></div>
            <div style={row}><label style={lbl}>Banner дарахад очих холбоос (URL)</label><input style={inp} value={form.bannerLink} onChange={e=>setF("bannerLink",e.target.value)} placeholder="https://..."/></div>
            <div style={row}><label style={lbl}>Banner дээрх бичвэр / тайлбар</label><input style={inp} value={form.bannerCaption} onChange={e=>setF("bannerCaption",e.target.value)} placeholder="Шинэ бүтээгдэхүүн уугаа — дарж дэлгэрэнгүйг үзнэ үү"/></div>
          </div>
        </div>

        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button onClick={()=>setForm(site)} disabled={saved} style={{ padding:"9px 18px", borderRadius:10, border:"1.5px solid #E8D8E0", background:"#fff", color:"#7A6070", fontSize:14, cursor:saved?"default":"pointer", fontFamily:"inherit", opacity:saved?0.5:1 }}>Буцаах</button>
          <button onClick={()=>onSiteChange(form)} style={{ padding:"9px 24px", borderRadius:10, border:"none", background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Хадгалах ✓</button>
        </div>
      </div>
    </div>
  );
}

// ── Password Tab ───────────────────────────────────────────────────────────────
function PasswordTab({ password, onPasswordChange }) {
  const [cur,  setCur]  = useState("");
  const [next, setNext] = useState("");
  const [conf, setConf] = useState("");
  const [status, setStatus] = useState(null);
  const [msg,    setMsg]    = useState("");
  const inp = { borderRadius:8, border:"1.5px solid #E8D8E0", padding:"10px 14px", fontSize:14, width:"100%", background:"#FFF8FB", color:"#2D1B2E", outline:"none", fontFamily:"inherit", boxSizing:"border-box" };
  const lbl = { fontSize:12, fontWeight:700, color:"#A0708A", marginBottom:5, display:"block", letterSpacing:0.4 };
  const submit = () => {
    setStatus(null);
    if (!cur||!next||!conf)   { setStatus("err"); setMsg("Бүх талбарыг бөглөнө үү"); return; }
    if (cur!==password)       { setStatus("err"); setMsg("Одоогийн нууц үг буруу байна"); return; }
    if (next.length<6)        { setStatus("err"); setMsg("Шинэ нууц үг хамгийн багадаа 6 тэмдэгт байна"); return; }
    if (next!==conf)          { setStatus("err"); setMsg("Шинэ нууц үг таарахгүй байна"); return; }
    onPasswordChange(next);
    setStatus("ok"); setMsg("Нууц үг амжилттай солигдлоо ✓");
    setCur(""); setNext(""); setConf("");
  };
  return (
    <div style={{ maxWidth:420 }}>
      <div style={{ background:"#fff", border:"1.5px solid #F0E0E8", borderRadius:16, padding:28 }}>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#2D1B2E", marginBottom:20 }}>🔐 Нууц үг солих</div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div><label style={lbl}>Одоогийн нууц үг</label><input type="password" value={cur}  onChange={e=>{setCur(e.target.value);setStatus(null);}} placeholder="••••••••" style={inp}/></div>
          <div><label style={lbl}>Шинэ нууц үг (6+ тэмдэгт)</label><input type="password" value={next} onChange={e=>{setNext(e.target.value);setStatus(null);}} placeholder="••••••••" style={inp}/></div>
          <div><label style={lbl}>Шинэ нууц үг давтах</label><input type="password" value={conf} onChange={e=>{setConf(e.target.value);setStatus(null);}} onKeyDown={e=>e.key==="Enter"&&submit()} placeholder="••••••••" style={{...inp,borderColor:conf&&conf!==next?"#E07070":"#E8D8E0"}}/></div>
          {status && <div style={{ padding:"10px 14px", borderRadius:10, background:status==="ok"?"#F0FFF4":"#FFF0F0", border:`1px solid ${status==="ok"?"#A0D8B0":"#F0C0C0"}`, color:status==="ok"?"#2A7A4A":"#C06060", fontSize:13, fontWeight:600 }}>{status==="ok"?"✅ ":"❌ "}{msg}</div>}
          <button onClick={submit} style={{ padding:11, borderRadius:10, background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", border:"none", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>Нууц үг солих</button>
        </div>
      </div>
    </div>
  );
}

// ── Admin Panel ────────────────────────────────────────────────────────────────
function AdminPanel({ stores, onStoresChange, cats, onCatsChange, site, onSiteChange, password, onPasswordChange, onLogout }) {
  const [tab,      setTab]      = useState("stores");
  const [editId,   setEditId]   = useState(null);
  const [adding,   setAdding]   = useState(false);
  const [filterCat,setFilterCat]= useState("all");
  const [search,   setSearch]   = useState("");

  const EMPTY_STORE = { name:"", category:cats[0]?.id||"", tags:"", address:"", phone:"", web:"", map:"", fb:"", description:"", order:99, ad:false, adLabel:"", active:true, image:"", hours:[...EMPTY_HOURS] };

  const saveStore = store => {
    if (adding) {
      const maxId = Math.max(0,...stores.map(s=>s.id));
      onStoresChange([...stores,{...store,id:maxId+1}]);
      setAdding(false);
    } else {
      onStoresChange(stores.map(s=>s.id===editId?{...store,id:editId}:s));
      setEditId(null);
    }
  };
  const del    = id => { if (window.confirm("Устгах уу?")) onStoresChange(stores.filter(s=>s.id!==id)); };
  const toggle = (id,k) => onStoresChange(stores.map(s=>s.id===id?{...s,[k]:!s[k]}:s));

  let visible = [...stores];
  if (filterCat!=="all") visible = visible.filter(s=>s.category===filterCat);
  if (search) visible = visible.filter(s=>s.name.toLowerCase().includes(search.toLowerCase())||s.tags.some(t=>t.toLowerCase().includes(search.toLowerCase())));
  visible.sort((a,b)=>a.order-b.order);

  const hdr  = { fontSize:11, fontWeight:700, color:"#A0708A", letterSpacing:0.6, padding:"8px 10px", borderBottom:"1.5px solid #F0E0E8", background:"#FFF8FB", textAlign:"left" };
  const cell = { padding:"10px", fontSize:13, color:"#2D1B2E", borderBottom:"1px solid #F8F0F4", verticalAlign:"middle" };
  const Tab = ({id,icon,label}) => (
    <button onClick={()=>setTab(id)} style={{ padding:"9px 18px", borderRadius:10, border:"none", background:tab===id?"linear-gradient(135deg,#E8A0B4,#C46A8A)":"transparent", color:tab===id?"#fff":"#A0708A", fontWeight:tab===id?700:400, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>{icon} {label}</button>
  );

  return (
    <div style={{ minHeight:"100vh", background:"#FFF8FB", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ background:"linear-gradient(135deg,#2D1B2E 0%,#5A2A45 100%)", padding:"18px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:24 }}>🌸</span>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#FFE8F0", fontWeight:700 }}>Админ Самбар</div>
            <div style={{ fontSize:12, color:"#D4A0B8" }}>Ээж & Хүүхдийн Лавлах</div>
          </div>
        </div>
        <button onClick={onLogout} style={{ padding:"7px 18px", borderRadius:8, border:"1px solid #D4A0B855", background:"transparent", color:"#FFE8F0", fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>Гарах</button>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:24 }}>
        <div style={{ display:"inline-flex", gap:4, background:"#F8F0F4", borderRadius:12, padding:4, marginBottom:24, flexWrap:"wrap" }}>
          <Tab id="stores"   icon="🏪" label="Дэлгүүрүүд"/>
          <Tab id="cats"     icon="🗂"  label="Ангилалууд"/>
          <Tab id="site"     icon="🌐" label="Сайтын тохиргоо"/>
          <Tab id="password" icon="🔐" label="Нууц үг"/>
        </div>

        {/* Stores */}
        {tab==="stores" && (
          <>
            <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>
              <button onClick={()=>{setAdding(true);setEditId(null);}} style={{ padding:"9px 20px", borderRadius:10, background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", border:"none", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>+ Дэлгүүр нэмэх</button>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Хайх..." style={{ padding:"9px 14px", borderRadius:10, border:"1.5px solid #E8D8E0", background:"#fff", fontSize:14, outline:"none", minWidth:180, fontFamily:"inherit" }}/>
              <select value={filterCat} onChange={e=>setFilterCat(e.target.value)} style={{ padding:"9px 14px", borderRadius:10, border:"1.5px solid #E8D8E0", background:"#fff", fontSize:13, fontFamily:"inherit" }}>
                <option value="all">Бүх ангилал</option>
                {cats.map(c=><option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
              </select>
              <span style={{ marginLeft:"auto", fontSize:13, color:"#A0708A" }}>Нийт: <b>{visible.length}</b></span>
            </div>
            {adding && (
              <div style={{ background:"#fff", border:"1.5px solid #F0C0D0", borderRadius:16, padding:24, marginBottom:20 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, color:"#2D1B2E", marginBottom:18 }}>Шинэ дэлгүүр нэмэх</div>
                <StoreForm initial={{...EMPTY_STORE}} cats={cats} onSave={saveStore} onCancel={()=>setAdding(false)}/>
              </div>
            )}
            <div style={{ background:"#fff", borderRadius:16, border:"1.5px solid #F0E0E8", overflow:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:700 }}>
                <thead>
                  <tr>
                    <th style={{...hdr,width:40}}>#</th>
                    <th style={{...hdr,width:60}}>Зураг</th>
                    <th style={hdr}>Нэр</th>
                    <th style={hdr}>Ангилал</th>
                    <th style={hdr}>Утас</th>
                    <th style={hdr}>Зар</th>
                    <th style={hdr}>Идэвхтэй</th>
                    <th style={hdr}>Үйлдэл</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.length===0 && <tr><td colSpan={8} style={{...cell,textAlign:"center",color:"#C0A0B0",padding:32}}>Дэлгүүр олдсонгүй</td></tr>}
                  {visible.map(s=>{
                    const cat = getCatFrom(cats,s.category);
                    return editId===s.id ? (
                      <tr key={s.id}><td colSpan={8} style={{ padding:20, background:"#FFF5F8", borderBottom:"1.5px solid #F0C0D0" }}>
                        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#2D1B2E", marginBottom:16 }}>Засварлах: {s.name}</div>
                        <StoreForm initial={{...s,tags:s.tags.join(", "),hours:s.hours||[...EMPTY_HOURS]}} cats={cats} onSave={saveStore} onCancel={()=>setEditId(null)}/>
                      </td></tr>
                    ) : (
                      <tr key={s.id} style={{ opacity:s.active?1:0.4 }}>
                        <td style={{...cell,textAlign:"center",fontWeight:700,color:"#C0A0B0"}}>{s.order}</td>
                        <td style={cell}>{s.image?<img src={s.image} alt="" style={{width:44,height:36,objectFit:"cover",borderRadius:6,display:"block"}}/>:<span style={{fontSize:22}}>{cat.emoji}</span>}</td>
                        <td style={cell}><div style={{fontWeight:600}}>{s.name}</div><div style={{fontSize:11,color:"#A0708A",marginTop:2}}>{s.tags.slice(0,2).join(", ")}</div></td>
                        <td style={cell}><span style={{fontSize:12,padding:"3px 10px",borderRadius:99,background:cat.color,color:cat.accent,fontWeight:600,whiteSpace:"nowrap"}}>{cat.emoji} {cat.label.split("–")[0].split("&")[0].trim()}</span></td>
                        <td style={{...cell,fontSize:12,whiteSpace:"nowrap"}}>{s.phone||"—"}</td>
                        <td style={cell}><label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}><input type="checkbox" checked={s.ad} onChange={()=>toggle(s.id,"ad")}/>{s.ad&&<span style={{fontSize:11,color:"#C46A8A",fontWeight:700}}>{s.adLabel}</span>}</label></td>
                        <td style={cell}><label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}><input type="checkbox" checked={s.active} onChange={()=>toggle(s.id,"active")}/><span style={{fontSize:12,color:s.active?"#4A9A6A":"#C0A0B0"}}>{s.active?"Идэвхтэй":"Идэвхгүй"}</span></label></td>
                        <td style={cell}><div style={{display:"flex",gap:6}}><button onClick={()=>{setEditId(s.id);setAdding(false);}} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #E8D8E0",background:"#FFF8FB",color:"#7A6070",fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Засах</button><button onClick={()=>del(s.id)} style={{padding:"5px 12px",borderRadius:7,border:"1px solid #F0C0C0",background:"#FFF5F5",color:"#C06060",fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Устгах</button></div></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
        {tab==="cats"     && <CategoryManager cats={cats} onCatsChange={onCatsChange} stores={stores}/>}
        {tab==="site"     && <SiteSettingsTab site={site} onSiteChange={onSiteChange}/>}
        {tab==="password" && <PasswordTab password={password} onPasswordChange={onPasswordChange}/>}
      </div>
    </div>
  );
}

// ── Login ──────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin, password }) {
  const [pw,  setPw]  = useState("");
  const [err, setErr] = useState(false);
  const submit = () => { if (pw===password) onLogin(); else { setErr(true); setPw(""); } };
  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"linear-gradient(135deg,#FFF0F5 0%,#F8E8F4 100%)", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ background:"#fff", borderRadius:20, border:"1.5px solid #F0D8E8", padding:40, width:340, boxShadow:"0 8px 40px #E8A0B422" }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontSize:36, marginBottom:8 }}>🌸</div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:"#2D1B2E", fontWeight:700 }}>Админ Нэвтрэх</div>
          <div style={{ fontSize:13, color:"#A0708A", marginTop:4 }}>Ээж & Хүүхдийн Лавлах</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <input type="password" value={pw} onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&submit()} placeholder="Нууц үг" autoFocus style={{ padding:"11px 16px", borderRadius:10, border:`1.5px solid ${err?"#E07070":"#E8D8E0"}`, fontSize:15, outline:"none", fontFamily:"inherit", width:"100%", boxSizing:"border-box" }}/>
          {err && <div style={{ fontSize:13, color:"#C06060", background:"#FFF0F0", padding:"8px 12px", borderRadius:8, border:"1px solid #F0C0C0" }}>❌ Нууц үг буруу байна</div>}
          <button onClick={submit} style={{ padding:11, borderRadius:10, background:"linear-gradient(135deg,#E8A0B4,#C46A8A)", border:"none", color:"#fff", fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"inherit" }}>Нэвтрэх</button>
        </div>
        <div style={{ fontSize:11, color:"#C0A0B0", textAlign:"center", marginTop:16 }}>Анхны нууц үг: <b>admin1234</b></div>
      </div>
    </div>
  );
}

// ── Public Site ────────────────────────────────────────────────────────────────
function PublicSite({ stores, cats, site }) {
  const [q,         setQ]         = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [now,       setNow]       = useState(new Date());

  // Refresh time every minute for open/close status
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  let results = stores.filter(s=>s.active);
  if (activeCat!=="all") results = results.filter(s=>s.category===activeCat);
  const sq = q.trim();
  if (sq) {
    results = results.map(s=>({...s,_score:scoreStore(s,sq,cats)})).filter(s=>s._score>0).sort((a,b)=>b._score-a._score||a.order-b.order);
  } else {
    results = [...results].sort((a,b)=>(b.ad?1:0)-(a.ad?1:0)||a.order-b.order);
  }
  const adStores      = results.filter(s=>s.ad);
  const regularStores = results.filter(s=>!s.ad);

  return (
    <div style={{ minHeight:"100vh", background:"#FFF8FB", fontFamily:"'DM Sans',sans-serif" }}>
      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,#2D1B2E 0%,#5A2A45 60%,#8B4A6A 100%)", padding:"48px 24px 56px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:180, height:180, borderRadius:"50%", background:"#E8A0B418", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", bottom:-20, left:-20, width:120, height:120, borderRadius:"50%", background:"#F0C0D018", pointerEvents:"none" }}/>
        <div style={{ fontSize:40, marginBottom:10 }}>🌸</div>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, color:"#FFE8F0", fontWeight:700, margin:0, lineHeight:1.2 }}>{site.title}</h1>
        <p style={{ color:"#D4A0B8", fontSize:15, margin:"10px 0 28px", lineHeight:1.6, maxWidth:500, marginLeft:"auto", marginRight:"auto" }}>{site.subtitle}</p>
        <div style={{ maxWidth:540, margin:"0 auto", position:"relative" }}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Хайх: хүүхдийн хувцас, органик хоол, онлайн сургалт..." style={{ width:"100%", padding:"15px 54px 15px 20px", borderRadius:14, border:"none", fontSize:15, background:"#fff", color:"#2D1B2E", outline:"none", boxSizing:"border-box", boxShadow:"0 4px 24px #00000022", fontFamily:"inherit" }}/>
          <span style={{ position:"absolute", right:18, top:"50%", transform:"translateY(-50%)", fontSize:20, pointerEvents:"none" }}>🔍</span>
        </div>
        {q && <div style={{ marginTop:10, fontSize:13, color:"#D4A0B8" }}>{results.length} үр дүн "{q}" хайлтаар</div>}
      </div>

      {/* Banner ad */}
      {site.bannerActive && site.bannerImage && (
        <div style={{ maxWidth:1100, margin:"20px auto 0", padding:"0 24px" }}>
          <a href={site.bannerLink||"#"} target={site.bannerLink?"_blank":"_self"} rel="noreferrer" style={{ display:"block", borderRadius:16, overflow:"hidden", position:"relative", boxShadow:"0 4px 20px #E8A0B433", textDecoration:"none" }}>
            <img src={site.bannerImage} alt="banner" style={{ width:"100%", maxHeight:220, objectFit:"cover", display:"block" }}/>
            {site.bannerCaption && (
              <div style={{ position:"absolute", bottom:0, left:0, right:0, background:"linear-gradient(transparent,rgba(45,27,46,0.75))", padding:"20px 24px 14px", color:"#fff", fontSize:14, fontWeight:600 }}>{site.bannerCaption}</div>
            )}
            <div style={{ position:"absolute", top:10, right:12, background:"rgba(45,27,46,0.6)", color:"#FFE8F0", fontSize:10, padding:"2px 8px", borderRadius:99, fontWeight:700 }}>ЗАР</div>
          </a>
        </div>
      )}

      {/* Category pills */}
      <div style={{ padding:"20px 24px 0", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          <button onClick={()=>setActiveCat("all")} style={{ padding:"8px 18px", borderRadius:99, border:`1.5px solid ${activeCat==="all"?"#C46A8A":"#E8D8E0"}`, background:activeCat==="all"?"#FFF0F5":"#fff", color:activeCat==="all"?"#C46A8A":"#7A6070", fontSize:13, fontWeight:activeCat==="all"?700:400, cursor:"pointer", fontFamily:"inherit" }}>🏠 Бүгд</button>
          {cats.map(c=>(
            <button key={c.id} onClick={()=>setActiveCat(c.id)} style={{ padding:"8px 18px", borderRadius:99, border:`1.5px solid ${activeCat===c.id?c.accent:"#E8D8E0"}`, background:activeCat===c.id?c.color:"#fff", color:activeCat===c.id?c.accent:"#7A6070", fontSize:13, fontWeight:activeCat===c.id?700:400, cursor:"pointer", fontFamily:"inherit", whiteSpace:"nowrap" }}>{c.emoji} {c.label}</button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px 24px 48px" }}>
        {results.length===0 ? (
          <div style={{ textAlign:"center", padding:"60px 0" }}>
            <div style={{ fontSize:48, marginBottom:12 }}>🔍</div>
            <div style={{ fontSize:16, fontWeight:600, color:"#7A6070" }}>Дэлгүүр олдсонгүй</div>
            <div style={{ fontSize:14, marginTop:6, color:"#C0A0B0" }}>Өөр үгээр хайж үзнэ үү</div>
          </div>
        ) : (
          <>
            {adStores.length>0 && !sq && (
              <div style={{ marginBottom:28 }}>
                <div style={{ fontSize:12, fontWeight:700, color:"#C46A8A", letterSpacing:0.8, marginBottom:12 }}>✨ ОНЦЛОХ ДЭЛГҮҮРҮҮД</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:16 }}>
                  {adStores.map(s=><StoreCard key={s.id} store={s} q={sq} cats={cats}/>)}
                </div>
                <div style={{ borderBottom:"1.5px dashed #F0D0E0", margin:"24px 0 20px" }}/>
              </div>
            )}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:16 }}>
              {(sq?results:regularStores).map(s=><StoreCard key={s.id} store={s} q={sq} cats={cats}/>)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── App Root ───────────────────────────────────────────────────────────────────
export default function App() {
  const [stores,   setStores]   = useState(SAMPLE_STORES);
  const [cats,     setCats]     = useState(DEFAULT_CATEGORIES);
  const [site,     setSite]     = useState(DEFAULT_SITE);
  const [view,     setView]     = useState("public");
  const [password, setPassword] = useState(INITIAL_PASSWORD);

  return (
    <div>
      <div style={{ position:"fixed", bottom:18, right:18, zIndex:999, display:"flex", gap:8 }}>
        {view!=="public" && <button onClick={()=>setView("public")} style={{ padding:"8px 16px", borderRadius:99, background:"#fff", border:"1.5px solid #E8D8E0", color:"#7A6070", fontSize:12, cursor:"pointer", fontFamily:"inherit", boxShadow:"0 2px 10px #00000015" }}>🌐 Нүүр хуудас</button>}
        {view==="public" && <button onClick={()=>setView("login")}  style={{ padding:"8px 16px", borderRadius:99, background:"#2D1B2E", border:"none", color:"#FFE8F0", fontSize:12, cursor:"pointer", fontFamily:"inherit", boxShadow:"0 2px 10px #00000033" }}>🔑 Админ</button>}
      </div>
      {view==="public"  && <PublicSite stores={stores} cats={cats} site={site}/>}
      {view==="login"   && <LoginScreen onLogin={()=>setView("admin")} password={password}/>}
      {view==="admin"   && <AdminPanel stores={stores} onStoresChange={setStores} cats={cats} onCatsChange={setCats} site={site} onSiteChange={setSite} password={password} onPasswordChange={setPassword} onLogout={()=>setView("public")}/>}
    </div>
  );
}
