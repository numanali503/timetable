import { useState, useEffect } from "react";

const cats = {
  prayer:    { color: "#34d399", dark: "#059669", light: "#d1fae5", emoji: "🕌", label: "Prayer" },
  sleep:     { color: "#94a3b8", dark: "#475569", light: "#f1f5f9", emoji: "😴", label: "Sleep / Rest" },
  nap:       { color: "#64748b", dark: "#334155", light: "#f1f5f9", emoji: "🛌", label: "Nap (late night ahead)" },
  meal:      { color: "#fbbf24", dark: "#d97706", light: "#fef3c7", emoji: "🍳", label: "Meal & Cooking" },
  chinese:   { color: "#60a5fa", dark: "#1d4ed8", light: "#dbeafe", emoji: "🀄", label: "Chinese Class" },
  speaking:  { color: "#38bdf8", dark: "#0369a1", light: "#e0f2fe", emoji: "💬", label: "Speaking Practice" },
  study:     { color: "#818cf8", dark: "#4338ca", light: "#e0e7ff", emoji: "📖", label: "Chinese Self-Study" },
  ml:        { color: "#c084fc", dark: "#7e22ce", light: "#f3e8ff", emoji: "🤖", label: "ML / DL Study" },
  exercise:  { color: "#fb923c", dark: "#c2410c", light: "#fff7ed", emoji: "💪", label: "Exercise" },
  professor: { color: "#f87171", dark: "#b91c1c", light: "#fee2e2", emoji: "📋", label: "Professor Work" },
  family:    { color: "#f472b6", dark: "#be185d", light: "#fce7f3", emoji: "📞", label: "Family / Friends" },
  personal:  { color: "#a8b2c0", dark: "#64748b", light: "#f8fafc", emoji: "🪥", label: "Personal / Hygiene" },
  reels:     { color: "#a78bfa", dark: "#5b21b6", light: "#ede9fe", emoji: "📱", label: "Reels / Relax" },
};

function toMins(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
function fmtTime(t) {
  const [h, m] = t.split(":").map(Number);
  const norm = ((h % 24) + 24) % 24;
  const ap = norm >= 12 ? "PM" : "AM";
  const dh = norm === 0 ? 12 : norm > 12 ? norm - 12 : norm;
  return `${dh}:${String(m).padStart(2, "0")} ${ap}`;
}
function getEnd(start, dur) {
  const total = toMins(start) + dur;
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return fmtTime(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
}
function fmtDur(d) {
  if (d >= 60) return `${Math.floor(d / 60)}h${d % 60 ? ` ${d % 60}m` : ""}`;
  return `${d}m`;
}

// Speaking practice: 10:30 PM (22:30) → 12:30 AM (00:30) = 120 min
// On those nights sleep is 00:30 → 05:00 = 4.5 hrs → compensated by 1hr nap after Dhuhr

const S = {
  Monday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                     c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                     c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",             c: "meal" },
    { s: "07:30", d: 60,  l: "Get Ready + Fresh Up",             c: "personal" },
    { s: "08:30", d: 120, l: "Chinese Class 🎓",                 c: "chinese" },
    { s: "10:30", d: 120, l: "ML / Deep Learning",               c: "ml" },
    { s: "12:30", d: 30,  l: "Lunch",                            c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                     c: "prayer" },
    { s: "13:15", d: 60,  l: "Nap 💤 (late night ahead)",        c: "nap" },
    { s: "14:15", d: 75,  l: "Chinese Self-Study (Exam Prep)",   c: "study" },
    { s: "15:30", d: 30,  l: "Break + Reels",                    c: "reels" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                       c: "prayer" },
    { s: "16:15", d: 75,  l: "Chinese Revision (Exam Prep)",     c: "study" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                      c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",              c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                      c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                   c: "prayer" },
    { s: "19:45", d: 60,  l: "Dinner + Family / Friends Call",   c: "family" },
    { s: "20:45", d: 15,  l: "Isha Prayer",                      c: "prayer" },
    { s: "21:00", d: 90,  l: "Professor Work / Admin",           c: "professor" },
    { s: "22:30", d: 120, l: "🌙 Chinese Speaking Practice",     c: "speaking" },
    { s: "00:30", d: 270, l: "Sleep 💤",                         c: "sleep" },
  ],
  Tuesday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 60,  l: "Get Ready + Fresh Up",              c: "personal" },
    { s: "08:30", d: 120, l: "ML / Deep Learning (Morning)",      c: "ml" },
    { s: "10:30", d: 120, l: "Chinese Self-Study",                c: "study" },
    { s: "12:30", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                      c: "prayer" },
    { s: "13:15", d: 60,  l: "Nap 💤 (late night ahead)",         c: "nap" },
    { s: "14:15", d: 105, l: "Professor Work",                    c: "professor" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "ML / Deep Learning (Afternoon)",    c: "ml" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 60,  l: "Dinner + Family / Friends Call",    c: "family" },
    { s: "20:45", d: 15,  l: "Isha Prayer",                       c: "prayer" },
    { s: "21:00", d: 90,  l: "Chinese Revision",                  c: "study" },
    { s: "22:30", d: 120, l: "🌙 Chinese Speaking Practice",      c: "speaking" },
    { s: "00:30", d: 270, l: "Sleep 💤",                          c: "sleep" },
  ],
  Wednesday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 60,  l: "Get Ready + Fresh Up",              c: "personal" },
    { s: "08:30", d: 120, l: "Chinese Class 🎓",                  c: "chinese" },
    { s: "10:30", d: 120, l: "ML / Deep Learning",                c: "ml" },
    { s: "12:30", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                      c: "prayer" },
    { s: "13:15", d: 105, l: "Chinese Self-Study",                c: "study" },
    { s: "15:00", d: 60,  l: "Break + Reels (max 1 hr)",          c: "reels" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "Chinese Revision",                  c: "study" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 30,  l: "Dinner",                            c: "meal" },
    { s: "20:15", d: 15,  l: "Isha Prayer (before meeting)",      c: "prayer" },
    { s: "20:30", d: 150, l: "⚠️ Professor Meeting",              c: "professor" },
    { s: "23:00", d: 360, l: "Sleep 💤",                          c: "sleep" },
  ],
  Thursday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 60,  l: "Get Ready + Fresh Up",              c: "personal" },
    { s: "08:30", d: 120, l: "Chinese Self-Study (Exam Prep)",    c: "study" },
    { s: "10:30", d: 120, l: "ML / Deep Learning",                c: "ml" },
    { s: "12:30", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                      c: "prayer" },
    { s: "13:15", d: 60,  l: "Nap 💤 (late night ahead)",         c: "nap" },
    { s: "14:15", d: 105, l: "Professor Work",                    c: "professor" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "ML / Deep Learning",                c: "ml" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 60,  l: "Dinner + Family / Friends Call",    c: "family" },
    { s: "20:45", d: 15,  l: "Isha Prayer",                       c: "prayer" },
    { s: "21:00", d: 90,  l: "Chinese Revision",                  c: "study" },
    { s: "22:30", d: 120, l: "🌙 Chinese Speaking Practice",      c: "speaking" },
    { s: "00:30", d: 270, l: "Sleep 💤",                          c: "sleep" },
  ],
  Friday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 60,  l: "Get Ready + Fresh Up",              c: "personal" },
    { s: "08:30", d: 120, l: "Chinese Class 🎓",                  c: "chinese" },
    { s: "10:30", d: 120, l: "ML / Deep Learning",                c: "ml" },
    { s: "12:30", d: 30,  l: "Jumu'ah — Friday Prayer 🕌",        c: "prayer" },
    { s: "13:00", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:30", d: 45,  l: "Nap 💤 (late night ahead)",         c: "nap" },
    { s: "14:15", d: 105, l: "Chinese Self-Study (Exam Prep)",    c: "study" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "Chinese Revision",                  c: "study" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 75,  l: "Dinner + Family / Friends Call",    c: "family" },
    { s: "21:00", d: 15,  l: "Isha Prayer",                       c: "prayer" },
    { s: "21:15", d: 75,  l: "Professor Work / Admin",            c: "professor" },
    { s: "22:30", d: 120, l: "🌙 Chinese Speaking Practice",      c: "speaking" },
    { s: "00:30", d: 270, l: "Sleep 💤",                          c: "sleep" },
  ],
  Saturday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 90,  l: "Personal Time + Self Care",         c: "personal" },
    { s: "09:00", d: 120, l: "Chinese Revision (Exam Prep)",      c: "study" },
    { s: "11:00", d: 90,  l: "ML / Deep Learning",                c: "ml" },
    { s: "12:30", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                      c: "prayer" },
    { s: "13:15", d: 105, l: "Professor Work / Admin",            c: "professor" },
    { s: "15:00", d: 60,  l: "Break + Reels (max 1 hr)",          c: "reels" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "Long Family / Friends Call ❤️",     c: "family" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 75,  l: "Dinner + Relax",                    c: "reels" },
    { s: "21:00", d: 15,  l: "Isha Prayer",                       c: "prayer" },
    { s: "21:15", d: 75,  l: "Light Study / Reading",             c: "study" },
    { s: "22:30", d: 30,  l: "Wind Down",                         c: "reels" },
    { s: "23:00", d: 360, l: "Sleep 💤",                          c: "sleep" },
  ],
  Sunday: [
    { s: "05:00", d: 20,  l: "Fajr Prayer",                      c: "prayer" },
    { s: "05:20", d: 100, l: "Sleep / Rest",                      c: "sleep" },
    { s: "07:00", d: 30,  l: "Cook & Eat Breakfast",              c: "meal" },
    { s: "07:30", d: 90,  l: "Personal Time + Week Planning",     c: "personal" },
    { s: "09:00", d: 120, l: "Chinese Mock Test / Review",        c: "study" },
    { s: "11:00", d: 90,  l: "ML / Deep Learning",                c: "ml" },
    { s: "12:30", d: 30,  l: "Lunch",                             c: "meal" },
    { s: "13:00", d: 15,  l: "Dhuhr Prayer",                      c: "prayer" },
    { s: "13:15", d: 105, l: "ML / Deep Learning (cont.)",        c: "ml" },
    { s: "15:00", d: 60,  l: "Break + Reels (max 1 hr)",          c: "reels" },
    { s: "16:00", d: 15,  l: "Asr Prayer",                        c: "prayer" },
    { s: "16:15", d: 75,  l: "Long Family / Friends Call ❤️",     c: "family" },
    { s: "17:30", d: 60,  l: "Exercise 🏃",                       c: "exercise" },
    { s: "18:30", d: 30,  l: "Shower + Freshen Up",               c: "personal" },
    { s: "19:00", d: 30,  l: "Cook Dinner",                       c: "meal" },
    { s: "19:30", d: 15,  l: "Maghrib Prayer",                    c: "prayer" },
    { s: "19:45", d: 75,  l: "Dinner + Relax + Reels",            c: "reels" },
    { s: "21:00", d: 15,  l: "Isha Prayer",                       c: "prayer" },
    { s: "21:15", d: 45,  l: "Next Week Prep / Planning",         c: "personal" },
    { s: "22:00", d: 60,  l: "Free Time / Wind Down",             c: "reels" },
    { s: "23:00", d: 360, l: "Sleep 💤",                          c: "sleep" },
  ],
};

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const SHORT = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const ALERTS = {
  Monday:    { type: "info", msg: "🌙 Speaking Practice 10:30 PM–12:30 AM — nap after Dhuhr is scheduled!" },
  Tuesday:   { type: "info", msg: "🌙 Speaking Practice 10:30 PM–12:30 AM — nap after Dhuhr is scheduled!" },
  Wednesday: { type: "warn", msg: "⚠️ Professor Meeting 8:30–11:00 PM — no speaking practice tonight" },
  Thursday:  { type: "info", msg: "🌙 Speaking Practice 10:30 PM–12:30 AM — nap after Dhuhr is scheduled! (If prof meeting, skip practice)" },
  Friday:    { type: "info", msg: "🌙 Speaking Practice 10:30 PM–12:30 AM — nap after lunch is scheduled!" },
};

function getDaySummary(items) {
  const totals = {};
  items.forEach(i => {
    if (!totals[i.c]) totals[i.c] = 0;
    totals[i.c] += i.d;
  });
  return totals;
}

export default function App() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const defaultDay = DAYS.includes(today) ? today : "Monday";
  const [day, setDay] = useState(defaultDay);
  const [tab, setTab] = useState("schedule");
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    setVisible([]);
    const items = S[day];
    items.forEach((_, i) => {
      setTimeout(() => setVisible(v => [...v, i]), i * 28);
    });
  }, [day]);

  const items = S[day];
  const alert = ALERTS[day];
  const summary = getDaySummary(items);
  const totalChinese = (summary.chinese || 0) + (summary.speaking || 0) + (summary.study || 0);
  const examDays = Math.max(0, Math.ceil((new Date("2026-05-29") - new Date()) / 86400000));

  return (
    <div style={{
      fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif",
      background: "#0d1117",
      minHeight: "100vh",
      maxWidth: 480,
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        padding: "18px 16px 14px",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ position:"absolute", bottom:-20, left:-20, width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.03)" }} />
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 6 }}>
          📅 My Discipline Schedule
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          <span style={{
            background:"rgba(255,255,255,0.12)", backdropFilter:"blur(4px)",
            borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600,
            border:"1px solid rgba(255,255,255,0.15)"
          }}>🎯 Chinese Exam: May 29</span>
          <span style={{
            background: examDays <= 10 ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.12)",
            backdropFilter:"blur(4px)",
            borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600,
            border:`1px solid ${examDays <= 10 ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.15)"}`,
          }}>⏳ {examDays} days left</span>
          <span style={{
            background:"rgba(56,189,248,0.15)", backdropFilter:"blur(4px)",
            borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600,
            border:"1px solid rgba(56,189,248,0.3)"
          }}>🌙 Practice: 10:30 PM–12:30 AM</span>
        </div>
      </div>

      {/* DAY TABS */}
      <div style={{
        display:"flex", background:"#161b22",
        borderBottom:"1px solid #30363d", overflowX:"auto",
      }}>
        {DAYS.map((d, i) => {
          const isToday = d === today;
          const active = d === day;
          return (
            <button key={d} onClick={() => setDay(d)} style={{
              flex:1, minWidth:44, border:"none", padding:"10px 0",
              fontSize:11, fontWeight: active ? 800 : 500,
              background:"transparent",
              color: active ? "#60a5fa" : isToday ? "#fbbf24" : "#8b949e",
              cursor:"pointer",
              borderBottom: active ? "2px solid #60a5fa" : "2px solid transparent",
              transition:"all 0.15s", position:"relative",
            }}>
              {SHORT[i]}
              {isToday && !active && (
                <div style={{
                  position:"absolute", bottom:4, left:"50%", transform:"translateX(-50%)",
                  width:4, height:4, borderRadius:"50%", background:"#fbbf24"
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* INNER TABS */}
      <div style={{
        display:"flex", background:"#161b22",
        borderBottom:"1px solid #21262d", padding:"0 12px", gap:4
      }}>
        {["schedule","stats","legend"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            border:"none", background:"transparent", padding:"8px 12px",
            fontSize:12, fontWeight: tab===t ? 700 : 400,
            color: tab===t ? "#c9d1d9" : "#6e7681",
            borderBottom: tab===t ? "2px solid #f0883e" : "2px solid transparent",
            cursor:"pointer", textTransform:"capitalize", letterSpacing:"0.3px"
          }}>{t}</button>
        ))}
      </div>

      {/* CONTENT */}
      <div style={{ flex:1, background:"#0d1117", overflowY:"auto" }}>

        {alert && tab === "schedule" && (
          <div style={{
            background: alert.type === "warn" ? "rgba(245,158,11,0.1)" : "rgba(56,189,248,0.08)",
            borderLeft:`3px solid ${alert.type === "warn" ? "#f59e0b" : "#38bdf8"}`,
            padding:"8px 14px", fontSize:12,
            color: alert.type === "warn" ? "#fbbf24" : "#38bdf8",
            fontWeight:600, lineHeight:1.4,
          }}>
            {alert.msg}
          </div>
        )}

        {/* SCHEDULE */}
        {tab === "schedule" && (
          <div style={{ padding:"10px 10px 80px" }}>
            {items.map((item, i) => {
              const cat = cats[item.c];
              const show = visible.includes(i);
              const isNight = item.c === "speaking";
              return (
                <div key={i} style={{
                  display:"flex", marginBottom:5,
                  background: isNight ? "rgba(56,189,248,0.07)" : "#161b22",
                  borderRadius:10, overflow:"hidden",
                  border: isNight ? "1px solid rgba(56,189,248,0.25)" : "1px solid #21262d",
                  opacity: show ? 1 : 0,
                  transform: show ? "translateY(0)" : "translateY(6px)",
                  transition:`opacity 0.25s ease ${i*0.02}s, transform 0.25s ease ${i*0.02}s`,
                }}>
                  <div style={{ width:3, background:cat.color, flexShrink:0 }} />
                  <div style={{
                    width:38, display:"flex", alignItems:"center", justifyContent:"center",
                    background:"rgba(255,255,255,0.03)", fontSize:16, flexShrink:0,
                  }}>
                    {cat.emoji}
                  </div>
                  <div style={{ padding:"8px 10px", flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13, fontWeight:600, color: isNight ? "#7dd3fc" : "#e6edf3", marginBottom:2, lineHeight:1.3 }}>
                      {item.l}
                    </div>
                    <div style={{ fontSize:11, color:"#6e7681", display:"flex", gap:8 }}>
                      <span>{fmtTime(item.s)} → {getEnd(item.s, item.d)}</span>
                      <span style={{ color:cat.color, fontWeight:600 }}>{fmtDur(item.d)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* STATS */}
        {tab === "stats" && (
          <div style={{ padding:"14px 12px 80px" }}>
            <div style={{ fontSize:13, color:"#8b949e", marginBottom:12, fontWeight:600 }}>
              Time breakdown for {day}
            </div>
            {Object.entries(summary).sort((a,b) => b[1]-a[1]).map(([key, mins]) => {
              const cat = cats[key];
              const pct = Math.round((mins / (18*60)) * 100);
              return (
                <div key={key} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:12, color:"#c9d1d9", fontWeight:600 }}>
                      {cat.emoji} {cat.label}
                    </span>
                    <span style={{ fontSize:12, color:cat.color, fontWeight:700 }}>
                      {fmtDur(mins)}
                    </span>
                  </div>
                  <div style={{ height:6, background:"#21262d", borderRadius:3, overflow:"hidden" }}>
                    <div style={{
                      height:"100%", background:cat.color, borderRadius:3,
                      width:`${Math.min(pct * 2, 100)}%`, transition:"width 0.6s ease",
                    }} />
                  </div>
                </div>
              );
            })}
            <div style={{
              marginTop:16, padding:"12px 14px",
              background:"rgba(96,165,250,0.08)", borderRadius:10,
              border:"1px solid rgba(96,165,250,0.2)"
            }}>
              <div style={{ fontSize:12, color:"#60a5fa", fontWeight:700, marginBottom:6 }}>📊 Focus Summary</div>
              <div style={{ fontSize:12, color:"#8b949e", lineHeight:1.8 }}>
                🀄 Chinese (total): <b style={{color:"#818cf8"}}>{fmtDur(totalChinese)}</b><br/>
                🤖 ML / DL: <b style={{color:"#c084fc"}}>{fmtDur(summary.ml || 0)}</b><br/>
                💪 Exercise: <b style={{color:"#fb923c"}}>{fmtDur(summary.exercise || 0)}</b><br/>
                😴 Sleep: <b style={{color:"#94a3b8"}}>{fmtDur((summary.sleep||0)+(summary.nap||0))}</b><br/>
                📞 Family: <b style={{color:"#f472b6"}}>{fmtDur(summary.family || 0)}</b>
              </div>
            </div>
          </div>
        )}

        {/* LEGEND */}
        {tab === "legend" && (
          <div style={{ padding:"14px 12px 80px" }}>
            <div style={{ fontSize:13, color:"#8b949e", marginBottom:12, fontWeight:600 }}>
              Activity categories
            </div>
            {Object.entries(cats).map(([key, cat]) => (
              <div key={key} style={{
                display:"flex", alignItems:"center", gap:12, marginBottom:6,
                background:"#161b22", borderRadius:8, padding:"10px 12px",
                border:"1px solid #21262d",
              }}>
                <div style={{ width:10, height:10, borderRadius:3, background:cat.color, flexShrink:0 }} />
                <span style={{ fontSize:16 }}>{cat.emoji}</span>
                <span style={{ fontSize:13, color:"#c9d1d9", fontWeight:500 }}>{cat.label}</span>
              </div>
            ))}
            <div style={{
              marginTop:16, padding:"12px 14px",
              background:"rgba(52,211,153,0.07)", borderRadius:10,
              border:"1px solid rgba(52,211,153,0.2)", fontSize:12, color:"#6e7681", lineHeight:1.9
            }}>
              <b style={{color:"#34d399"}}>📌 Notes</b><br/>
              • Speaking practice: 10:30 PM – 12:30 AM (Mon/Tue/Thu/Fri)<br/>
              • A nap is scheduled after Dhuhr on those days to compensate<br/>
              • Wednesday: no speaking practice (prof meeting 8:30–11 PM)<br/>
              • Sat/Sun: full 6 hrs sleep — use to recover<br/>
              • Prayer times are approximate — adjust to your local city<br/>
              • Friday: Jumu'ah prayer at ~12:30 PM — don't miss it!
            </div>
          </div>
        )}
      </div>

      <div style={{
        position:"sticky", bottom:0,
        background:"linear-gradient(to top, #0d1117 60%, transparent)",
        height:30, pointerEvents:"none"
      }} />
    </div>
  );
}