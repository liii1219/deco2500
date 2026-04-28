import { useState } from "react";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const D = {
  bg:"#07070E", s1:"#0D0D1A", s2:"#131326",
  border:"#18182E", purple:"#51247A", purpleDim:"#1A0D30",
  hot:"#EF4444", green:"#10B981", blue:"#3B82F6",
  amber:"#F59E0B", teal:"#06B6D4",
  text:"#E8E8F8", sub:"#52527A", hint:"#26263C",
};
const SY = { fontFamily:"'Syne',system-ui,sans-serif" };
const DM = { fontFamily:"'DM Sans',system-ui,sans-serif" };
const CC = {
  SOCIAL:"#7B4FBE", ARTS:"#F59E0B", CAREER:"#3B82F6",
  SPORTS:"#10B981", PERSONAL:"#52527A", CLASS:"#3B82F6", DEADLINE:"#EF4444",
};

/* ─── Data ───────────────────────────────────────────────────────────────── */
const EVENTS = [
  { id:1, title:"Tech Club BBQ", club:"UQ Tech Society",
    category:"SOCIAL", date:"Fri 2 May", dayNum:"02", month:"MAY",
    time:"12:00 – 14:00", location:"Great Court, St Lucia", free:true,
    description:"Join the UQ Tech Society for our annual end-of-semester BBQ! Free food, cold drinks, and networking with fellow tech students and industry guests. All faculties welcome — no RSVP needed, just show up.",
    registration:"Free entry", spots:"Open to all · 200+ expected",
    mapX:130, mapY:180,
    friends:[{i:"SH",n:"Shirley Chen",c:"#3B82F6"},{i:"VY",n:"Vyshnav Raj",c:"#10B981"},{i:"JM",n:"James Turner",c:"#F59E0B"}] },
  { id:2, title:"Photography Campus Walk", club:"UQ Photography Society",
    category:"ARTS", date:"Sat 3 May", dayNum:"03", month:"MAY",
    time:"10:00 – 13:00", location:"UQ Campus, St Lucia", free:true,
    description:"Explore UQ's stunning architecture and green spaces through a photography lens. Any camera welcome — phone cameras are perfect. All skill levels, beginners especially encouraged.",
    registration:"Free · Limited spots", spots:"30 spots — 18 remaining",
    mapX:200, mapY:120,
    friends:[{i:"JO",n:"Josh Park",c:"#7B4FBE"}] },
  { id:3, title:"Business Networking Night", club:"UQ Commerce Society",
    category:"CAREER", date:"Thu 1 May", dayNum:"01", month:"MAY",
    time:"18:00 – 20:00", location:"Forgan Smith Building", free:true,
    description:"Connect with professionals, alumni, and recruiters over free pizza and drinks. Smart casual dress. Great for students interested in finance, consulting, or grad roles.",
    registration:"Free · RSVP required", spots:"50 spots — 12 remaining",
    mapX:160, mapY:240,
    friends:[] },
  { id:4, title:"Climbing Club Session", club:"UQ Climbing Club",
    category:"SPORTS", date:"Wed 30 Apr", dayNum:"30", month:"APR",
    time:"17:30 – 19:30", location:"UQ Sport Complex", free:false,
    description:"Weekly bouldering and top-rope session. Beginners are absolutely welcome — harnesses and shoes available to hire. Great workout, great community vibes.",
    registration:"Members free · Guests $10", spots:"Walk-ins welcome",
    mapX:260, mapY:185,
    friends:[{i:"VY",n:"Vyshnav Raj",c:"#10B981"}] },
];

const FRIENDS_LIST = [
  { i:"SH", n:"Shirley Chen",  c:"#3B82F6", evts:[1,2], mutual:3,
    schedule:[{t:"Mon 9–11",l:"DECO2500 Lecture",busy:true},{t:"Wed Free",l:"Available all day",busy:false},{t:"Fri 12–14",l:"Tech Club BBQ",busy:false,event:true}] },
  { i:"VY", n:"Vyshnav Raj",   c:"#10B981", evts:[1,4], mutual:5,
    schedule:[{t:"Mon 10–12",l:"CSSE3002 Lecture",busy:true},{t:"Wed 17:30",l:"Climbing Session",busy:false,event:true},{t:"Fri 12–14",l:"Tech Club BBQ",busy:false,event:true}] },
  { i:"JM", n:"James Turner",  c:"#F59E0B", evts:[1,3], mutual:2,
    schedule:[{t:"Thu 18:00",l:"Networking Night",busy:false,event:true},{t:"Fri 12–14",l:"Tech Club BBQ",busy:false,event:true}] },
  { i:"JO", n:"Josh Park",     c:"#7B4FBE", evts:[2],   mutual:4,
    schedule:[{t:"Sat 10–13",l:"Photography Walk",busy:false,event:true}] },
];

const FEED_ITEMS = [
  { i:"SH", c:"#3B82F6", txt:"Shirley just RSVP'd to Tech Club BBQ",     ts:"2 min ago", eventId:1 },
  { i:"VY", c:"#10B981", txt:"Vyshnav is interested in Photography Walk", ts:"1 hr ago",  eventId:2 },
  { i:"JM", c:"#F59E0B", txt:"James joined Business Networking Night",    ts:"3 hr ago",  eventId:3 },
  { i:"JO", c:"#7B4FBE", txt:"Josh saved Photography Campus Walk",        ts:"5 hr ago",  eventId:2 },
];

const CAL = {
  0:[{start:9,dur:2,label:"CSSE3002 Lecture",sub:"Axon Building 49",cat:"CLASS"},
     {start:13,dur:2,label:"DECO2500 HCI",sub:"Learning Innovation Building",cat:"CLASS"},
     {start:17,dur:.5,label:"DECO2500 A2 Due",sub:"Online submission",cat:"DEADLINE"}],
  1:[{start:10,dur:2,label:"MATH3202 Lecture",sub:"Prentice Building",cat:"CLASS"},
     {start:14,dur:1,label:"Study Group",sub:"Biological Sciences Library",cat:"PERSONAL"}],
  2:[{start:9,dur:1.5,label:"CSSE3002 Tutorial",sub:"Hawken Engineering",cat:"CLASS"},
     {start:17.5,dur:2,label:"Climbing Club Session",sub:"UQ Sport Complex",cat:"SPORTS"}],
  3:[{start:14,dur:2,label:"CSSE3002 Lab",sub:"Hawken Engineering",cat:"CLASS"},
     {start:18,dur:2,label:"Business Networking Night",sub:"Forgan Smith Building",cat:"CAREER"}],
  4:[{start:12,dur:2,label:"Tech Club BBQ",sub:"Great Court · 3 friends going",cat:"SOCIAL"}],
};

const WEEK=[
  {s:"M",n:"28",full:"MON 28 APR"},{s:"T",n:"29",full:"TUE 29 APR"},
  {s:"W",n:"30",full:"WED 30 APR"},{s:"T",n:"1",full:"THU 1 MAY"},
  {s:"F",n:"2",full:"FRI 2 MAY"},{s:"S",n:"3",full:"SAT 3 MAY"},
  {s:"S",n:"4",full:"SUN 4 MAY"},
];

/* ─── Atoms ──────────────────────────────────────────────────────────────── */
function Av({ init, color, size=24 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:color,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:Math.floor(size*.38), fontWeight:700, color:"#fff",
      border:`2px solid ${D.bg}`, flexShrink:0, ...DM }}>
      {init}
    </div>
  );
}

function FriendRow({ friends, label=true }) {
  if (!friends || !friends.length) return null;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
      <div style={{ display:"flex" }}>
        {friends.slice(0,3).map((f,i) => (
          <div key={f.n} style={{ marginLeft:i?-7:0, position:"relative", zIndex:3-i }}>
            <Av init={f.i} color={f.c} size={20} />
          </div>
        ))}
      </div>
      {label && <span style={{ fontSize:11, color:D.sub, ...DM }}>
        {friends.length===1?`${friends[0].n} going`:`${friends.length} friends going`}
      </span>}
    </div>
  );
}

function Divider() { return <div style={{ height:1, background:D.border, margin:"14px 0" }} />; }
function SL({ children }) {
  return <div style={{ fontSize:10, fontWeight:700, color:D.sub, letterSpacing:"1px", marginBottom:10, ...DM }}>{children}</div>;
}

/* ─── Toast ──────────────────────────────────────────────────────────────── */
function Toast({ msg, type }) {
  if (!msg) return null;
  const m = { success:["#0A2D1A",D.green], info:[D.s1,D.blue], rsvp:[D.purpleDim,D.purple], share:[D.s1,D.teal] };
  const [bg,dot] = m[type]||m.info;
  return (
    <div style={{ position:"absolute", bottom:88, left:14, right:14, zIndex:55,
      background:bg, border:`1px solid ${dot}50`, borderRadius:14,
      padding:"12px 14px", display:"flex", alignItems:"center", gap:10,
      animation:"toastSlide .3s ease both", boxShadow:"0 4px 24px rgba(0,0,0,.5)" }}>
      <div style={{ width:8, height:8, borderRadius:"50%", background:dot, flexShrink:0 }} />
      <span style={{ fontSize:12.5, color:D.text, lineHeight:1.4, ...DM }}>{msg}</span>
    </div>
  );
}

/* ─── Reminder Sheet ─────────────────────────────────────────────────────── */
function ReminderSheet({ event, onSet, onSkip }) {
  if (!event) return null;
  return (
    <div style={{ position:"absolute", inset:0, zIndex:30, background:"rgba(0,0,0,.7)", display:"flex", alignItems:"flex-end" }}>
      <div style={{ width:"100%", background:D.s1, borderRadius:"22px 22px 0 0", padding:"22px 20px 44px", border:`1px solid ${D.border}` }}>
        <div style={{ width:36, height:4, borderRadius:2, background:D.border, margin:"0 auto 20px" }} />
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:18 }}>
          <div style={{ width:50, height:50, borderRadius:14, background:D.purpleDim, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M13 3C9.69 3 7 5.69 7 9v4L5 16h16l-2-3V9C19 5.69 16.31 3 13 3z" stroke={D.purple} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>
              <path d="M10.5 16c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5" stroke={D.purple} strokeWidth="1.6" fill="none"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:D.text, ...SY }}>Set a Reminder</div>
            <div style={{ fontSize:12, color:D.sub, marginTop:2, ...DM }}>{event.title}</div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[["1 day before","1DAY",false],["1 hour before","1HOUR",false],["Both — day & hour before","BOTH",true]].map(([label,val,primary]) => (
            <button key={val} onClick={() => onSet(val)} style={{
              background:primary?D.purple:D.s2, border:`1.5px solid ${primary?D.purple:D.border}`,
              borderRadius:14, color:"#fff", fontSize:15, fontWeight:primary?700:500,
              padding:"15px 0", cursor:"pointer", width:"100%", ...DM }}>
              {label}
            </button>
          ))}
          <button onClick={onSkip} style={{ background:"none", border:"none", color:D.sub, fontSize:13, cursor:"pointer", padding:"10px 0", ...DM }}>Skip for now</button>
        </div>
      </div>
    </div>
  );
}

/* ─── Share Sheet ────────────────────────────────────────────────────────── */
function ShareSheet({ event, onClose, onShare }) {
  if (!event) return null;
  return (
    <div style={{ position:"absolute", inset:0, zIndex:30, background:"rgba(0,0,0,.7)", display:"flex", alignItems:"flex-end" }}>
      <div style={{ width:"100%", background:D.s1, borderRadius:"22px 22px 0 0", padding:"22px 20px 44px", border:`1px solid ${D.border}` }}>
        <div style={{ width:36, height:4, borderRadius:2, background:D.border, margin:"0 auto 20px" }} />
        <div style={{ fontSize:18, fontWeight:800, color:D.text, marginBottom:4, ...SY }}>Share Event</div>
        <div style={{ background:D.s2, borderRadius:12, padding:"12px 14px", marginBottom:20, border:`1px solid ${D.border}` }}>
          <div style={{ fontSize:14, fontWeight:700, color:D.text, ...SY }}>{event.title}</div>
          <div style={{ fontSize:12, color:D.sub, marginTop:4, ...DM }}>{event.date} · {event.time}</div>
        </div>
        <SL>SHARE WITH</SL>
        <div style={{ display:"flex", gap:14, marginBottom:22 }}>
          {FRIENDS_LIST.map(f => (
            <div key={f.n} onClick={() => onShare(f.n)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, cursor:"pointer" }}>
              <div style={{ width:52, height:52, borderRadius:"50%", border:`2px solid ${f.c}`, padding:2, boxSizing:"border-box" }}>
                <Av init={f.i} color={f.c} size={44} />
              </div>
              <span style={{ fontSize:10, color:D.sub, ...DM }}>{f.n.split(" ")[0]}</span>
            </div>
          ))}
        </div>
        <button onClick={onClose} style={{ width:"100%", background:"none", border:`1px solid ${D.border}`, borderRadius:12, color:D.sub, fontSize:14, padding:"13px 0", cursor:"pointer", ...DM }}>Cancel</button>
      </div>
    </div>
  );
}

/* ─── Friend Schedule Modal ──────────────────────────────────────────────── */
function FriendSchedule({ friend, onClose }) {
  if (!friend) return null;
  return (
    <div style={{ position:"absolute", inset:0, zIndex:22, background:D.bg, display:"flex", flexDirection:"column", animation:"appRise .28s ease both" }}>
      <div style={{ padding:"16px 16px 12px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0, borderBottom:`1px solid ${D.border}` }}>
        <button onClick={onClose} style={{ background:D.s1, border:`1px solid ${D.border}`, borderRadius:10, padding:"8px 14px", color:D.text, cursor:"pointer", display:"flex", alignItems:"center", gap:6, ...DM, fontSize:13, fontWeight:600 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back
        </button>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:"18px 16px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:22 }}>
          <div style={{ width:54, height:54, borderRadius:"50%", border:`2px solid ${friend.c}`, padding:2, boxSizing:"border-box" }}>
            <Av init={friend.i} color={friend.c} size={46} />
          </div>
          <div>
            <div style={{ fontSize:20, fontWeight:800, color:D.text, ...SY }}>{friend.n}</div>
            <div style={{ fontSize:12, color:D.sub, ...DM }}>{friend.mutual} events in common · {friend.evts.length} going this week</div>
          </div>
        </div>
        <SL>THIS WEEK'S SCHEDULE</SL>
        {friend.schedule.map((s,i) => (
          <div key={i} style={{ background:D.s1, borderRadius:12, padding:"13px 14px", marginBottom:9, border:`1px solid ${s.event?`${friend.c}50`:D.border}`, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:8, height:8, borderRadius:2, background:s.event?friend.c:s.busy?D.hot:D.green, flexShrink:0 }} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13.5, fontWeight:600, color:s.event?D.text:s.busy?D.sub:D.text, ...DM }}>{s.l}</div>
              <div style={{ fontSize:11, color:D.sub, marginTop:2, ...DM }}>{s.t}</div>
            </div>
            {s.event && <span style={{ background:`${friend.c}20`, color:friend.c, fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:6, ...DM }}>Going</span>}
            {s.busy && !s.event && <span style={{ background:"#2D0A0A", color:D.hot, fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:6, ...DM }}>Busy</span>}
          </div>
        ))}
        <div style={{ background:"#0A2D1A", borderRadius:12, padding:"13px 14px", marginTop:4, border:`1px solid ${D.green}40` }}>
          <div style={{ fontSize:13, fontWeight:700, color:D.green, ...DM }}>
            {friend.evts.length > 0 ? `Going to ${friend.evts.length} event${friend.evts.length>1?"s":""} you might like` : "No events scheduled yet"}
          </div>
          <div style={{ fontSize:11.5, color:"#86EFAC", marginTop:3, ...DM }}>
            {EVENTS.filter(e=>friend.evts.includes(e.id)).map(e=>e.title).join(" · ")}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Event Detail Modal ─────────────────────────────────────────────────── */
function EventModal({ event, saved, rsvpd, onSave, onRsvp, onShare, onClose }) {
  if (!event) return null;
  const color = CC[event.category];
  return (
    <div style={{ position:"absolute", inset:0, zIndex:20, background:D.bg, display:"flex", flexDirection:"column", animation:"appRise .28s ease both" }}>
      {/* Header */}
      <div style={{ padding:"16px 16px 12px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0, borderBottom:`1px solid ${D.border}` }}>
        <button onClick={onClose} style={{ background:D.s1, border:`1px solid ${D.border}`, borderRadius:10, padding:"8px 14px", color:D.text, cursor:"pointer", display:"flex", alignItems:"center", gap:6, minHeight:38, ...DM, fontSize:13, fontWeight:600 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back
        </button>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={onShare} style={{ background:D.s1, border:`1px solid ${D.border}`, borderRadius:10, width:40, height:40, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none"><circle cx="14" cy="3" r="2" stroke={D.teal} strokeWidth="1.4"/><circle cx="14" cy="14" r="2" stroke={D.teal} strokeWidth="1.4"/><circle cx="3" cy="8.5" r="2" stroke={D.teal} strokeWidth="1.4"/><path d="M5 7.7L12 4.3M5 9.3L12 12.7" stroke={D.teal} strokeWidth="1.4"/></svg>
          </button>
          <button onClick={onSave} style={{ background:saved?`${color}22`:D.s1, border:`1.5px solid ${saved?color:D.border}`, borderRadius:10, width:40, height:40, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <svg width="17" height="17" viewBox="0 0 17 17" fill={saved?color:"none"} stroke={saved?color:D.sub} strokeWidth="1.5" strokeLinejoin="round">
              <path d="M3.5 2.5h10a1 1 0 011 1v10.5l-5.5-3.3-5.5 3.3V3.5a1 1 0 011-1z"/>
            </svg>
          </button>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto" }}>
        {/* Hero */}
        <div style={{ padding:"18px 16px 20px", background:`${color}10`, borderBottom:`1px solid ${color}25` }}>
          <span style={{ background:`${color}22`, color, fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:6, letterSpacing:"0.7px", ...DM }}>{event.category}</span>
          <div style={{ fontSize:22, fontWeight:800, color:D.text, marginTop:10, letterSpacing:"-0.4px", lineHeight:1.2, ...SY }}>{event.title}</div>
          <div style={{ fontSize:13, color:D.sub, marginTop:5, ...DM }}>{event.club}</div>
        </div>

        <div style={{ padding:"16px 16px 0" }}>
          {/* Info grid */}
          <div style={{ background:D.s1, borderRadius:14, padding:"14px 16px", marginBottom:16, border:`1px solid ${D.border}` }}>
            {[
              [<svg key="t" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke={D.sub} strokeWidth="1.3"/><path d="M8 5v3l2.5 2.5" stroke={D.sub} strokeWidth="1.3" strokeLinecap="round"/></svg>, event.time, event.date],
              [<svg key="l" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C5.52 1.5 3.5 3.52 3.5 6c0 3.5 4.5 9 4.5 9s4.5-5.5 4.5-9C12.5 3.52 10.48 1.5 8 1.5z" stroke={D.sub} strokeWidth="1.3"/><circle cx="8" cy="6" r="1.5" fill={D.sub}/></svg>, event.location, null],
              [<svg key="r" width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3.5" width="12" height="10" rx="1.5" stroke={D.sub} strokeWidth="1.3"/><path d="M5.5 3.5V2M10.5 3.5V2M2 7h12" stroke={D.sub} strokeWidth="1.3" strokeLinecap="round"/></svg>, event.registration, event.spots],
            ].map(([icon,main,sub],i) => (
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:12, paddingBottom:i<2?12:0, marginBottom:i<2?12:0, borderBottom:i<2?`1px solid ${D.border}`:"none" }}>
                <div style={{ width:34, height:34, borderRadius:10, background:D.s2, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{icon}</div>
                <div>
                  <div style={{ fontSize:13.5, fontWeight:600, color:D.text, ...DM }}>{main}</div>
                  {sub && <div style={{ fontSize:12, color:D.sub, marginTop:2, ...DM }}>{sub}</div>}
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:700, color:D.text, marginBottom:8, ...DM }}>About this event</div>
            <div style={{ fontSize:13.5, color:D.sub, lineHeight:1.7, ...DM }}>{event.description}</div>
          </div>

          {/* Friends going */}
          {event.friends.length > 0 && (
            <div style={{ background:D.s1, borderRadius:14, padding:"14px 16px", marginBottom:16, border:`1px solid ${D.border}` }}>
              <div style={{ fontSize:12, fontWeight:700, color:D.sub, letterSpacing:"0.8px", marginBottom:12, ...DM }}>FRIENDS GOING</div>
              {event.friends.map(f => (
                <div key={f.n} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                  <Av init={f.i} color={f.c} size={34} />
                  <span style={{ fontSize:14, fontWeight:600, color:D.text, ...DM }}>{f.n}</span>
                  <span style={{ marginLeft:"auto", fontSize:11, color:D.green, background:"#0A2D1A", padding:"3px 9px", borderRadius:7, ...DM }}>Going ✓</span>
                </div>
              ))}
            </div>
          )}

          {/* RSVP status */}
          {rsvpd && (
            <div style={{ background:"#0A2D1A", borderRadius:12, padding:"13px 14px", marginBottom:16, border:`1px solid ${D.green}40`, display:"flex", alignItems:"center", gap:10 }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9l3.5 3.5 6.5-7" stroke={D.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <div>
                <div style={{ fontSize:13.5, fontWeight:700, color:"#fff", ...DM }}>You're going!</div>
                <div style={{ fontSize:12, color:"#86EFAC", marginTop:2, ...DM }}>Reminder set · {event.date} · {event.time.split("–")[0].trim()}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding:"12px 16px 32px", borderTop:`1px solid ${D.border}`, flexShrink:0 }}>
        <button onClick={onRsvp} style={{ width:"100%", height:54, borderRadius:16, cursor:"pointer",
          background:rsvpd?"#0A2D1A":D.purple, border:`1.5px solid ${rsvpd?D.green:D.purple}`,
          color:"#fff", fontSize:16, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", gap:8, ...DM }}>
          {rsvpd
            ? <><span style={{ color:D.green }}>Going</span><span style={{ color:D.sub, fontWeight:400, fontSize:13 }}>· tap to cancel</span></>
            : "I'm Going"}
        </button>
      </div>
    </div>
  );
}

/* ─── Lock Screen ────────────────────────────────────────────────────────── */
function LockScreen({ rsvpd, onRsvp, onUnlock, animOut }) {
  return (
    <div style={{ position:"absolute", inset:0, zIndex:10,
      background:"linear-gradient(160deg,#0A0718 0%,#080B1C 45%,#0C0D20 100%)",
      display:"flex", flexDirection:"column",
      animation:animOut?"lockSlideOut .38s ease forwards":"wakeFade .28s ease forwards",
      userSelect:"none" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }} viewBox="0 0 375 850" preserveAspectRatio="xMidYMid slice">
        <circle cx="60"  cy="190" r="95"  fill="#7B4FBE" opacity="0.07"/>
        <circle cx="330" cy="430" r="115" fill="#3B82F6" opacity="0.05"/>
        <circle cx="190" cy="690" r="75"  fill="#51247A" opacity="0.08"/>
      </svg>

      {/* Status */}
      <div style={{ padding:"16px 28px 0", display:"flex", justifyContent:"space-between", position:"relative" }}>
        <span style={{ fontSize:13, fontWeight:700, color:"rgba(255,255,255,.9)", ...DM }}>9:41</span>
        <div style={{ display:"flex", gap:5 }}>
          <svg width="16" height="11" viewBox="0 0 16 11"><rect x="0" y="7" width="3" height="4" rx=".8" fill="rgba(255,255,255,.9)"/><rect x="4.2" y="4.5" width="3" height="6.5" rx=".8" fill="rgba(255,255,255,.9)"/><rect x="8.4" y="2" width="3" height="9" rx=".8" fill="rgba(255,255,255,.9)"/><rect x="12.6" y="0" width="3" height="11" rx=".8" fill="rgba(255,255,255,.9)"/></svg>
          <svg width="25" height="11" viewBox="0 0 25 11"><rect x="0" y="1" width="21" height="9" rx="2" stroke="rgba(255,255,255,.9)" strokeWidth="1.2" fill="none"/><rect x="21.5" y="3.5" width="2.5" height="4" rx="1" fill="rgba(255,255,255,.9)"/><rect x="1.3" y="2.3" width="17.5" height="6.4" rx="1.2" fill="rgba(255,255,255,.9)"/></svg>
        </div>
      </div>

      {/* Clock */}
      <div style={{ textAlign:"center", padding:"36px 0 0", position:"relative" }}>
        <div style={{ fontSize:78, fontWeight:800, color:"#fff", letterSpacing:"-4px", lineHeight:1, ...SY }}>9:41</div>
        <div style={{ fontSize:16, color:"rgba(255,255,255,.45)", marginTop:9, ...DM }}>Monday, 28 April</div>
      </div>

      {/* Notification */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 20px", position:"relative" }}>
        <div style={{ background:"rgba(255,255,255,.09)", backdropFilter:"blur(32px)", WebkitBackdropFilter:"blur(32px)", borderRadius:22, padding:"17px", border:"1px solid rgba(255,255,255,.13)", animation:"notifSlideIn .45s .12s ease both" }}>
          {/* App row */}
          <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:12 }}>
            <div style={{ width:30, height:30, borderRadius:9, background:D.purple, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none"><circle cx="8.5" cy="8.5" r="3.2" fill="white"/><circle cx="8.5" cy="8.5" r="6.5" stroke="white" strokeWidth="1.1" strokeDasharray="2.2 1.5"/></svg>
            </div>
            <span style={{ fontSize:12.5, fontWeight:600, color:"rgba(255,255,255,.7)", ...DM }}>CampusPulse</span>
            <span style={{ marginLeft:"auto", fontSize:11, color:"rgba(255,255,255,.3)", ...DM }}>now</span>
          </div>

          {rsvpd ? (
            <>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:D.green }} />
                <span style={{ fontSize:15, fontWeight:700, color:"#fff", ...DM }}>RSVP Confirmed</span>
              </div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,.5)", marginBottom:14, ...DM }}>Tech Club BBQ · Great Court · 12:00 PM</div>
              <button onClick={onUnlock} style={{ width:"100%", background:"rgba(255,255,255,.11)", border:"1px solid rgba(255,255,255,.18)", borderRadius:12, color:"#fff", fontSize:13, fontWeight:600, padding:"12px 0", cursor:"pointer", ...DM }}>
                Open CampusPulse
              </button>
            </>
          ) : (
            <>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:D.hot, animation:"cpPulse 1.6s infinite" }} />
                <span style={{ fontSize:14.5, fontWeight:700, color:"#fff", ...DM }}>Live event nearby</span>
              </div>
              {/* 3 data points */}
              <div style={{ display:"flex", gap:7, marginBottom:14 }}>
                {[["📍","Great Court"],["⏱","Starts in 8 min"],["👥","Shirley + Vyshnav"]].map(([icon,val]) => (
                  <div key={val} style={{ flex:1, background:"rgba(255,255,255,.07)", borderRadius:9, padding:"7px 5px", textAlign:"center" }}>
                    <div style={{ fontSize:13 }}>{icon}</div>
                    <div style={{ fontSize:9.5, color:"rgba(255,255,255,.7)", fontWeight:500, marginTop:2, lineHeight:1.3, ...DM }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={onUnlock} style={{ flex:1, background:"rgba(255,255,255,.09)", border:"1px solid rgba(255,255,255,.18)", borderRadius:12, color:"rgba(255,255,255,.78)", fontSize:13, fontWeight:600, padding:"12px 0", cursor:"pointer", ...DM }}>View</button>
                <button onClick={onRsvp}   style={{ flex:1, background:D.purple, border:"none", borderRadius:12, color:"#fff", fontSize:13, fontWeight:700, padding:"12px 0", cursor:"pointer", ...DM }}>I'm In</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Swipe hint */}
      <div onClick={onUnlock} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:7, paddingBottom:34, cursor:"pointer", position:"relative" }}>
        <svg width="22" height="13" viewBox="0 0 22 13" fill="none" style={{ animation:"bounceUp 1.8s infinite", opacity:.6 }}>
          <path d="M1 11L11 1L21 11" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={{ fontSize:12, color:"rgba(255,255,255,.32)", letterSpacing:".3px", ...DM }}>Slide to unlock</span>
      </div>
    </div>
  );
}

/* ─── Event Cards ────────────────────────────────────────────────────────── */
function HeroCard({ event, saved, rsvpd, onSave, onTap }) {
  const dayWord = event.date.split(" ")[0].toUpperCase();
  return (
    <div onClick={onTap} style={{ background:D.purpleDim, borderRadius:16, padding:"18px 18px 16px", marginBottom:14, position:"relative", overflow:"hidden", border:`1px solid ${D.purple}40`, cursor:"pointer" }}>
      <div style={{ position:"absolute", right:-2, top:-10, fontSize:84, fontWeight:800, color:"#fff", opacity:.04, lineHeight:1, userSelect:"none", pointerEvents:"none", ...SY }}>{dayWord}</div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
        <span style={{ background:D.purple, color:"#fff", fontSize:9.5, fontWeight:700, padding:"3px 9px", borderRadius:5, letterSpacing:"0.7px", ...DM }}>FEATURED · {event.category}</span>
        <button onClick={e=>{e.stopPropagation();onSave();}} style={{ background:saved?"rgba(255,255,255,.9)":"rgba(255,255,255,.1)", border:"none", width:38, height:38, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <svg width="17" height="17" viewBox="0 0 17 17" fill={saved?D.purple:"none"} stroke={saved?D.purple:"white"} strokeWidth="1.5" strokeLinejoin="round">
            <path d="M3 2h11a1 1 0 011 1v11l-6-3.5-6 3.5V3a1 1 0 011-1z"/>
          </svg>
        </button>
      </div>
      <div style={{ fontSize:23, fontWeight:800, color:"#fff", lineHeight:1.2, letterSpacing:"-0.5px", marginBottom:4, ...SY }}>{event.title}</div>
      <div style={{ fontSize:12.5, color:"rgba(255,255,255,.5)", marginBottom:14, ...DM }}>{event.club}</div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", borderTop:"1px solid rgba(255,255,255,.1)", paddingTop:12 }}>
        <div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,.4)", ...DM }}>{event.date}</div>
          <div style={{ fontSize:14.5, fontWeight:700, color:"#fff", ...DM }}>{event.time}</div>
          <div style={{ fontSize:11.5, color:"rgba(255,255,255,.45)", marginTop:2, ...DM }}>{event.location}</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5 }}>
          <FriendRow friends={event.friends} label={false} />
          {event.friends.length>0 && <span style={{ fontSize:10.5, color:"rgba(255,255,255,.45)", ...DM }}>{event.friends.length} friends going</span>}
          {rsvpd && <span style={{ background:"#0A2D1A", color:D.green, fontSize:10.5, fontWeight:700, padding:"3px 9px", borderRadius:7, ...DM }}>You're going ✓</span>}
        </div>
      </div>
    </div>
  );
}

function TicketCard({ event, saved, rsvpd, onSave, onTap }) {
  const color = CC[event.category];
  return (
    <div onClick={onTap} style={{ background:D.s1, borderRadius:12, marginBottom:10, border:`1px solid ${rsvpd?`${color}55`:D.border}`, overflow:"hidden", cursor:"pointer" }}>
      <div style={{ padding:"13px 14px 10px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:8, height:8, borderRadius:2, background:color }} />
            <span style={{ fontSize:10, fontWeight:700, color, letterSpacing:"0.8px", ...DM }}>{event.category}</span>
            {rsvpd && <span style={{ fontSize:10, fontWeight:700, color:D.green, background:"#0A2D1A", padding:"2px 8px", borderRadius:5, ...DM }}>Going ✓</span>}
          </div>
          <button onClick={e=>{e.stopPropagation();onSave();}} style={{ background:saved?`${color}18`:"none", border:`1.5px solid ${saved?color:"transparent"}`, borderRadius:8, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill={saved?color:"none"} stroke={saved?color:D.sub} strokeWidth="1.5" strokeLinejoin="round">
              <path d="M3 2h9a1 1 0 011 1v9.5l-4.5-2.8-4.5 2.8V3a1 1 0 011-1z"/>
            </svg>
          </button>
        </div>
        <div style={{ fontSize:15.5, fontWeight:700, color:D.text, lineHeight:1.3, ...SY }}>{event.title}</div>
        <div style={{ fontSize:11.5, color:D.sub, marginTop:3, ...DM }}>{event.club}</div>
      </div>
      <div style={{ borderTop:`1px dashed ${color}35`, margin:"0 14px" }} />
      <div style={{ padding:"10px 14px 13px", display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:4 }}>
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke={D.sub} strokeWidth="1.2"/><path d="M5.5 3.2v2.3l1.5 1.5" stroke={D.sub} strokeWidth="1.2" strokeLinecap="round"/></svg>
            <span style={{ fontSize:11.5, color:D.sub, ...DM }}>{event.time}</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:event.friends.length?8:0 }}>
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M5 .5C2.79.5 1 2.29 1 4.5c0 2.7 4 7 4 7s4-4.3 4-7C9 2.29 7.21.5 5 .5z" stroke={D.sub} strokeWidth="1.2"/><circle cx="5" cy="4.5" r="1.2" fill={D.sub}/></svg>
            <span style={{ fontSize:11.5, color:D.sub, ...DM }}>{event.location.split(",")[0]}</span>
          </div>
          <FriendRow friends={event.friends} />
        </div>
        <div style={{ textAlign:"right", flexShrink:0 }}>
          <div style={{ fontSize:10, color:D.sub, ...DM }}>{event.month}</div>
          <div style={{ fontSize:28, fontWeight:800, color, lineHeight:1, ...SY }}>{event.dayNum}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Discover ───────────────────────────────────────────────────────────── */
const FILTERS = ["All","Social","Career","Sports","Arts","Free"];

function Discover({ saved, rsvpd, onSave, onTap }) {
  const [af, setAf] = useState("All");
  const filtered = EVENTS.filter(e => af==="All"?true:af==="Free"?e.free:e.category===af.toUpperCase());
  const [hero,...rest] = filtered.length ? filtered : EVENTS;
  return (
    <div style={{ padding:"4px 16px 24px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
        <div>
          <div style={{ fontSize:13, color:D.sub, fontWeight:500, ...DM }}>Good afternoon</div>
          <div style={{ fontSize:24, fontWeight:800, color:D.text, letterSpacing:"-0.6px", ...SY }}>Hello, Alex</div>
        </div>
        <Av init="AK" color={D.purple} size={42} />
      </div>
      <div style={{ display:"flex", borderBottom:`1px solid ${D.border}`, marginBottom:18, overflowX:"auto", scrollbarWidth:"none" }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setAf(f)} style={{ background:"none", border:"none", cursor:"pointer", padding:"9px 14px 10px", flexShrink:0, fontSize:13, fontWeight:af===f?700:500, color:af===f?D.text:D.sub, borderBottom:af===f?`2px solid ${D.purple}`:"2px solid transparent", marginBottom:-1, ...DM }}>{f}</button>
        ))}
      </div>
      {filtered.length===0
        ? <div style={{ textAlign:"center", padding:"50px 0", color:D.sub, fontSize:14, ...DM }}>No {af.toLowerCase()} events this week.</div>
        : <>
            <HeroCard event={hero} saved={saved.has(hero.id)} rsvpd={rsvpd.has(hero.id)} onSave={() => onSave(hero.id)} onTap={() => onTap(hero.id)} />
            {rest.length>0 && <SL>MORE THIS WEEK</SL>}
            {rest.map(e => <TicketCard key={e.id} event={e} saved={saved.has(e.id)} rsvpd={rsvpd.has(e.id)} onSave={() => onSave(e.id)} onTap={() => onTap(e.id)} />)}
          </>}
    </div>
  );
}

/* ─── Calendar ───────────────────────────────────────────────────────────── */
const PX=54, HS=8, HE=20;

function CalendarScreen({ rsvpd, onTap }) {
  const [day, setDay] = useState(0);
  const [conflictChecked, setConflictChecked] = useState(false);
  const de = CAL[day] || [];
  const hasClash = de.some(e=>["SOCIAL","SPORTS","CAREER"].includes(e.cat))&&de.some(e=>e.cat==="CLASS");
  const hours = Array.from({length:HE-HS},(_,i)=>HS+i);

  return (
    <div style={{ padding:"4px 16px 24px" }}>
      <div style={{ fontSize:24, fontWeight:800, color:D.text, letterSpacing:"-0.6px", marginBottom:14, ...SY }}>Calendar</div>
      <div style={{ background:"#0A2D1A", borderRadius:10, padding:"10px 13px", marginBottom:16, border:`1px solid ${D.green}30`, display:"flex", alignItems:"center", gap:9 }}>
        <div style={{ width:7, height:7, borderRadius:"50%", background:D.green }} />
        <span style={{ fontSize:12, color:D.green, fontWeight:600, ...DM }}>UQ Timetable synced · Events merged · Auto conflict detection</span>
      </div>

      {/* Week strip */}
      <SL>APR – MAY 2026</SL>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:18 }}>
        {WEEK.map((d,i) => {
          const hasEvt = (CAL[i]||[]).some(e=>e.cat!=="CLASS");
          const dotColor = hasEvt?CC[(CAL[i]||[]).find(e=>e.cat!=="CLASS")?.cat||"CLASS"]:"transparent";
          return (
            <div key={i} onClick={()=>{setDay(i);setConflictChecked(false);}} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, cursor:"pointer" }}>
              <span style={{ fontSize:10, color:D.sub, ...DM }}>{d.s}</span>
              <div style={{ width:32, height:32, borderRadius:"50%", background:day===i?D.purple:"transparent", border:`1px solid ${day===i?D.purple:D.border}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:13, fontWeight:day===i?700:500, color:day===i?"#fff":D.text, ...DM }}>{d.n}</span>
              </div>
              <div style={{ width:5, height:5, borderRadius:"50%", background:dotColor }} />
            </div>
          );
        })}
      </div>

      {/* Conflict checker */}
      <div onClick={() => setConflictChecked(true)} style={{ background:conflictChecked?(hasClash?"#2D0A0A":"#0A2D1A"):D.s1, border:`1px solid ${conflictChecked?(hasClash?D.hot:D.green):D.border}`, borderRadius:12, padding:"11px 14px", marginBottom:16, cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
        {!conflictChecked
          ? <><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="3" width="13" height="11" rx="1.5" stroke={D.sub} strokeWidth="1.3"/><path d="M5 3V1.5M11 3V1.5M1.5 6.5h13" stroke={D.sub} strokeWidth="1.3" strokeLinecap="round"/></svg><span style={{ fontSize:13, color:D.sub, ...DM }}>Check for schedule conflicts on {WEEK[day].full.toLowerCase()}</span></>
          : <><div style={{ fontSize:18 }}>{hasClash?"⚠️":"✅"}</div><div><div style={{ fontSize:13.5, fontWeight:700, color:hasClash?D.hot:D.green, ...DM }}>{hasClash?"Clash detected — review below":"All clear, no conflicts"}</div><div style={{ fontSize:11.5, color:D.sub, marginTop:2, ...DM }}>{hasClash?"An event overlaps with your class":"You're free to attend all events today"}</div></div></>}
      </div>

      <SL>{WEEK[day].full}</SL>

      {/* Time grid */}
      <div style={{ display:"flex", height:(HE-HS)*PX, position:"relative" }}>
        <div style={{ width:42, flexShrink:0, position:"relative" }}>
          {hours.map(h => <div key={h} style={{ position:"absolute", top:(h-HS)*PX-6, right:8, fontSize:9.5, color:D.hint, ...DM }}>{h}:00</div>)}
        </div>
        <div style={{ flex:1, position:"relative" }}>
          {hours.map(h => <div key={h} style={{ position:"absolute", top:(h-HS)*PX, left:0, right:0, height:1, background:D.border }} />)}
          {de.length===0 && <div style={{ position:"absolute", top:"40%", left:0, right:0, textAlign:"center", color:D.sub, fontSize:14, ...DM }}>No events today — enjoy the free time</div>}
          {de.map((e,i) => {
            const color = CC[e.cat];
            const matched = EVENTS.find(ev=>ev.title===e.label);
            return (
              <div key={i} onClick={matched?()=>onTap(matched.id):undefined} style={{ position:"absolute", top:(e.start-HS)*PX, left:4, right:0, height:e.dur*PX-4, background:`${color}16`, border:`1px solid ${color}38`, borderLeft:`3px solid ${color}`, borderRadius:"0 10px 10px 0", padding:"6px 9px", overflow:"hidden", cursor:matched?"pointer":"default" }}>
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  <div style={{ fontSize:12, fontWeight:700, color:D.text, lineHeight:1.2, ...DM }}>{e.label}</div>
                  <span style={{ background:`${color}28`, color, fontSize:8.5, fontWeight:700, padding:"1px 5px", borderRadius:4, flexShrink:0, marginLeft:4, ...DM }}>{e.cat}</span>
                </div>
                {e.dur>=.75 && <div style={{ fontSize:10.5, color:D.sub, marginTop:2, ...DM }}>{e.sub}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Social ─────────────────────────────────────────────────────────────── */
function SocialScreen({ rsvpd, onTap, onQuickRsvp, onViewFriend }) {
  return (
    <div style={{ padding:"4px 16px 24px" }}>
      <div style={{ fontSize:24, fontWeight:800, color:D.text, letterSpacing:"-0.6px", marginBottom:16, ...SY }}>Social</div>

      {/* Stats */}
      <div style={{ background:D.s1, borderRadius:14, padding:16, border:`1px solid ${D.border}`, marginBottom:18 }}>
        <SL>YOUR CIRCLE THIS WEEK</SL>
        <div style={{ display:"flex" }}>
          {[["4","Friends active",D.text],["3","Shared events","#7B4FBE"],["3","Going to BBQ",D.green]].map(([n,l,col],i,arr) => (
            <div key={l} style={{ flex:1, display:"flex" }}>
              <div style={{ flex:1, textAlign:"center" }}>
                <div style={{ fontSize:27, fontWeight:800, color:col, lineHeight:1, ...SY }}>{n}</div>
                <div style={{ fontSize:10.5, color:D.sub, marginTop:4, ...DM }}>{l}</div>
              </div>
              {i<arr.length-1 && <div style={{ width:1, background:D.border }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Story rings */}
      <SL>YOUR CIRCLE · TAP TO SEE SCHEDULE</SL>
      <div style={{ display:"flex", gap:14, overflowX:"auto", scrollbarWidth:"none", paddingBottom:16 }}>
        {FRIENDS_LIST.map((f,i) => (
          <div key={f.n} onClick={() => onViewFriend(i)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, flexShrink:0, cursor:"pointer" }}>
            <div style={{ width:56, height:56, borderRadius:"50%", border:`2.5px solid ${f.c}`, padding:2, boxSizing:"border-box" }}>
              <Av init={f.i} color={f.c} size={48} />
            </div>
            <span style={{ fontSize:10.5, color:D.sub, textAlign:"center", ...DM }}>{f.n.split(" ")[0]}</span>
            <span style={{ background:"#0A2D1A", color:D.green, fontSize:9.5, fontWeight:700, padding:"2px 7px", borderRadius:5, ...DM }}>{f.evts.length} going</span>
          </div>
        ))}
      </div>

      {/* Friend event cards */}
      {FRIENDS_LIST.map((f,fi) => (
        <div key={f.n} style={{ background:D.s1, borderRadius:12, padding:13, marginBottom:10, border:`1px solid ${D.border}` }}>
          <div onClick={() => onViewFriend(fi)} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12, cursor:"pointer" }}>
            <Av init={f.i} color={f.c} size={38} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14.5, fontWeight:700, color:D.text, ...SY }}>{f.n}</div>
              <div style={{ fontSize:11, color:D.sub, ...DM }}>{f.mutual} events in common · view schedule →</div>
            </div>
          </div>
          {f.evts.map(evtId => {
            const ev = EVENTS.find(e=>e.id===evtId);
            if (!ev) return null;
            const going = rsvpd.has(evtId);
            return (
              <div key={evtId} style={{ display:"flex", alignItems:"center", gap:9, background:D.s2, borderRadius:10, padding:"10px 11px", marginBottom:6, border:`1px solid ${going?`${CC[ev.category]}45`:D.border}` }}>
                <div style={{ width:7, height:7, borderRadius:2, background:CC[ev.category], flexShrink:0 }} />
                <div style={{ flex:1, minWidth:0, cursor:"pointer" }} onClick={() => onTap(evtId)}>
                  <div style={{ fontSize:13, fontWeight:600, color:D.text, ...DM }}>{ev.title}</div>
                  <div style={{ fontSize:11, color:D.sub, ...DM }}>{ev.date} · {ev.time.split("–")[0].trim()}</div>
                </div>
                <button onClick={e=>{e.stopPropagation();onQuickRsvp(evtId);}} style={{ background:going?"#0A2D1A":D.purple, border:`1px solid ${going?D.green:D.purple}`, borderRadius:9, color:going?D.green:"#fff", fontSize:11.5, fontWeight:700, padding:"7px 13px", cursor:"pointer", minHeight:34, flexShrink:0, whiteSpace:"nowrap", ...DM }}>
                  {going?"Going ✓":"Join"}
                </button>
              </div>
            );
          })}
        </div>
      ))}

      <Divider />
      <SL>RECENT ACTIVITY</SL>
      {FEED_ITEMS.map(({i,c,txt,ts,eventId}) => (
        <div key={txt} onClick={() => onTap(eventId)} style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:13, cursor:"pointer" }}>
          <Av init={i} color={c} size={32} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, color:D.text, lineHeight:1.45, ...DM }}>{txt}</div>
            <div style={{ fontSize:11, color:D.sub, marginTop:2, ...DM }}>{ts}</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginTop:2, flexShrink:0 }}><path d="M5 3l4 4-4 4" stroke={D.sub} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      ))}
    </div>
  );
}

/* ─── Map ────────────────────────────────────────────────────────────────── */
function MapView({ onTap }) {
  return (
    <div style={{ padding:"4px 16px 24px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div>
          <div style={{ fontSize:24, fontWeight:800, color:D.text, letterSpacing:"-0.6px", ...SY }}>Campus Map</div>
          <div style={{ fontSize:12, color:D.sub, marginTop:3, ...DM }}>Live events near you</div>
        </div>
        <div style={{ background:"#0A2D1A", borderRadius:9, padding:"7px 11px", display:"flex", alignItems:"center", gap:7, border:`1px solid ${D.green}35` }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:D.green, animation:"cpPulse 1.6s infinite" }} />
          <span style={{ fontSize:11.5, color:D.green, fontWeight:600, ...DM }}>4 events live</span>
        </div>
      </div>

      {/* Map SVG */}
      <div style={{ background:D.s1, borderRadius:18, border:`1px solid ${D.border}`, overflow:"hidden", marginBottom:16 }}>
        <svg width="100%" viewBox="0 0 343 300" style={{ display:"block" }}>
          <rect width="343" height="300" fill="#0D0D1A"/>
          {/* Roads */}
          <path d="M30 50 L313 50 L313 270 L30 270 Z" fill="#131326" stroke="#18182E" strokeWidth="1.2"/>
          <line x1="30" y1="160" x2="313" y2="160" stroke="#18182E" strokeWidth="1.2" strokeDasharray="8 5"/>
          <line x1="172" y1="50" x2="172" y2="270" stroke="#18182E" strokeWidth="1.2" strokeDasharray="8 5"/>
          {/* UQ text */}
          <text x="172" y="30" fill="#26263C" fontSize="11" fontFamily="DM Sans,sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="2">UQ ST LUCIA CAMPUS</text>
          {/* You */}
          <circle cx="172" cy="185" r="10" fill="#51247A" opacity="0.25"/>
          <circle cx="172" cy="185" r="5" fill="#51247A"/>
          <text x="183" y="182" fill="#7B4FBE" fontSize="10" fontFamily="DM Sans,sans-serif" fontWeight="700">You</text>

          {EVENTS.map(ev => {
            const color = CC[ev.category];
            const x = ev.mapX, y = ev.mapY;
            return (
              <g key={ev.id} onClick={() => onTap(ev.id)} style={{ cursor:"pointer" }}>
                <circle cx={x} cy={y} r="24" fill={color} opacity="0.1"/>
                <circle cx={x} cy={y} r="24" fill="none" stroke={color} strokeWidth="1.2" opacity="0.4" style={{ animation:`cpPulse ${1.5+ev.id*.3}s infinite` }}/>
                <circle cx={x} cy={y} r="11" fill={color} opacity="0.9"/>
                <text x={x} y={y+4} fill="#fff" fontSize="10" fontFamily="DM Sans,sans-serif" fontWeight="800" textAnchor="middle">♦</text>
                <text x={x} y={y+24} fill={color} fontSize="9" fontFamily="DM Sans,sans-serif" fontWeight="700" textAnchor="middle">{ev.title.split(" ").slice(0,2).join(" ")}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <SL>TAP A PIN TO VIEW EVENT DETAILS</SL>
      {EVENTS.map(ev => (
        <div key={ev.id} onClick={() => onTap(ev.id)} style={{ background:D.s1, borderRadius:12, padding:"12px 14px", marginBottom:9, border:`1px solid ${D.border}`, cursor:"pointer", display:"flex", gap:12, alignItems:"center" }}>
          <div style={{ width:38, height:38, borderRadius:11, background:`${CC[ev.category]}18`, border:`1.5px solid ${CC[ev.category]}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:CC[ev.category] }} />
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:14, fontWeight:700, color:D.text, ...SY }}>{ev.title}</div>
            <div style={{ fontSize:11.5, color:D.sub, ...DM }}>{ev.location.split(",")[0]} · {ev.time.split("–")[0].trim()}</div>
            {ev.friends.length>0 && <FriendRow friends={ev.friends} />}
          </div>
          <div style={{ textAlign:"right", flexShrink:0 }}>
            <div style={{ fontSize:9.5, color:D.sub, ...DM }}>{ev.month}</div>
            <div style={{ fontSize:22, fontWeight:800, color:CC[ev.category], lineHeight:1, ...SY }}>{ev.dayNum}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Saved ──────────────────────────────────────────────────────────────── */
function SavedScreen({ saved, rsvpd, reminders, onSave, onTap }) {
  const [prefs, setPrefs] = useState({reminders:true,location:true,friends:true,digest:false});
  const savedList = EVENTS.filter(e=>saved.has(e.id));

  return (
    <div style={{ padding:"4px 16px 24px" }}>
      <div style={{ fontSize:24, fontWeight:800, color:D.text, letterSpacing:"-0.6px", marginBottom:14, ...SY }}>Saved</div>
      <SL>UPCOMING SAVED EVENTS ({savedList.length})</SL>
      {savedList.length===0 && (
        <div style={{ textAlign:"center", padding:"30px 0 24px", color:D.sub, lineHeight:1.6, ...DM }}>
          <div style={{ fontSize:36, marginBottom:10 }}>🔖</div>
          <div style={{ fontSize:14, fontWeight:600, color:D.text }}>Nothing saved yet</div>
          <div style={{ fontSize:13, marginTop:4 }}>Bookmark events to get reminders and track them here</div>
        </div>
      )}
      {savedList.map(e => {
        const color = CC[e.category];
        const hasReminder = reminders.has(e.id);
        const going = rsvpd.has(e.id);
        return (
          <div key={e.id} onClick={() => onTap(e.id)} style={{ background:D.s1, borderRadius:14, marginBottom:11, border:`1px solid ${going?`${color}45`:D.border}`, overflow:"hidden", cursor:"pointer" }}>
            <div style={{ padding:"14px 14px 12px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6 }}>
                    <div style={{ width:7, height:7, borderRadius:2, background:color }} />
                    <span style={{ fontSize:10, fontWeight:700, color, letterSpacing:"0.7px", ...DM }}>{e.category}</span>
                    {going && <span style={{ fontSize:10, fontWeight:700, color:D.green, background:"#0A2D1A", padding:"2px 8px", borderRadius:5, ...DM }}>Going ✓</span>}
                  </div>
                  <div style={{ fontSize:15.5, fontWeight:700, color:D.text, ...SY }}>{e.title}</div>
                  <div style={{ fontSize:12, color:D.sub, marginTop:3, ...DM }}>{e.club}</div>
                </div>
                <button onClick={ev=>{ev.stopPropagation();onSave(e.id);}} style={{ background:`${color}18`, border:`1.5px solid ${color}`, borderRadius:10, width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0, marginLeft:10 }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill={color} stroke={color} strokeWidth="1.5" strokeLinejoin="round">
                    <path d="M3 2h10a1 1 0 011 1v10l-5-3-5 3V3a1 1 0 011-1z"/>
                  </svg>
                </button>
              </div>
              <div style={{ display:"flex", gap:16, marginTop:10, paddingTop:10, borderTop:`1px dashed ${color}28` }}>
                <span style={{ fontSize:12, color:D.sub, ...DM }}>{e.date}</span>
                <span style={{ fontSize:12, color:D.sub, ...DM }}>{e.time.split("–")[0].trim()}</span>
                <span style={{ fontSize:12, color:D.sub, ...DM }}>{e.location.split(",")[0]}</span>
              </div>
            </div>
            {/* Reminder bar */}
            <div style={{ padding:"9px 14px 10px", background:hasReminder?"#0A2D1A":D.s2, display:"flex", alignItems:"center", gap:9, borderTop:`1px solid ${D.border}` }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5C4.84 1.5 3.5 2.84 3.5 4.5v2L2.5 8h8l-1-1.5V4.5C9.5 2.84 8.16 1.5 6.5 1.5z" stroke={hasReminder?D.green:D.sub} strokeWidth="1.2" fill="none"/><path d="M5.5 8c0 .55.45 1 1 1s1-.45 1-1" stroke={hasReminder?D.green:D.sub} strokeWidth="1.2" fill="none"/></svg>
              <span style={{ fontSize:11.5, color:hasReminder?D.green:D.sub, fontWeight:hasReminder?600:400, ...DM }}>
                {hasReminder?"Reminder set · day before + 1 hour before":"No reminder — tap event to set one"}
              </span>
            </div>
          </div>
        );
      })}

      <Divider />
      <SL>NOTIFICATION PREFERENCES</SL>
      {[
        {key:"reminders", label:"Event Reminders",  sub:"Alerts before events you've saved"},
        {key:"location",  label:"Nearby Alerts",     sub:"Notify when you're close to an event"},
        {key:"friends",   label:"Friend Activity",   sub:"When friends RSVP or save events"},
        {key:"digest",    label:"Weekly Digest",      sub:"Sunday roundup of upcoming events"},
      ].map(({key,label,sub}) => (
        <div key={key} style={{ background:D.s1, borderRadius:11, padding:"13px 14px", marginBottom:9, border:`1px solid ${D.border}` }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:600, color:D.text, ...DM }}>{label}</div>
              <div style={{ fontSize:11.5, color:D.sub, marginTop:2, ...DM }}>{sub}</div>
            </div>
            <div onClick={() => setPrefs(p=>({...p,[key]:!p[key]}))} style={{ width:44, height:26, borderRadius:13, cursor:"pointer", background:prefs[key]?D.purple:D.border, position:"relative", flexShrink:0, marginLeft:12, transition:"background 0.25s" }}>
              <div style={{ position:"absolute", top:4, left:prefs[key]?22:4, width:18, height:18, borderRadius:"50%", background:"#fff", transition:"left 0.25s" }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Nav Icons ──────────────────────────────────────────────────────────── */
function NavIcon({ id, active }) {
  if (id==="discover") return (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
      <circle cx="11.5" cy="11.5" r="9" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11.5" cy="11.5" r="2.8" fill="currentColor"/>
      {[0,90,180,270].map(d=>{const r=d*Math.PI/180;return <line key={d} x1={11.5+6*Math.cos(r)} y1={11.5+6*Math.sin(r)} x2={11.5+9*Math.cos(r)} y2={11.5+9*Math.sin(r)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>;})}</svg>
  );
  if (id==="calendar") return (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
      <rect x="2.5" y="5.5" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="2.5" y1="10" x2="20.5" y2="10" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="8" y1="3" x2="8" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="15" y1="3" x2="15" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="7.5" y="13" width="3" height="3" rx=".5" fill="currentColor"/>
      <rect x="12.5" y="13" width="3" height="3" rx=".5" fill="currentColor"/>
    </svg>
  );
  if (id==="social") return (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
      <circle cx="9" cy="8.5" r="3.7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M2 20c0-4 3.1-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="17" cy="10" r="3.1" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 20c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
  if (id==="map") return (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
      <path d="M11.5 2C8.46 2 6 4.46 6 7.5c0 4.88 5.5 12.5 5.5 12.5s5.5-7.62 5.5-12.5C17 4.46 14.54 2 11.5 2z" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
  return (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
      <path d="M6.5 3h10a1 1 0 011 1v14.5l-6-3.6-6 3.6V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill={active?"currentColor":"none"}/>
    </svg>
  );
}

/* ─── CSS ────────────────────────────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');
  @keyframes cpPulse      { 0%,100%{opacity:1;transform:scale(1)}    50%{opacity:.25;transform:scale(.65)} }
  @keyframes wakeFade     { from{opacity:0}                            to{opacity:1} }
  @keyframes sleepFade    { from{opacity:1}                            to{opacity:0} }
  @keyframes lockSlideOut { from{opacity:1;transform:translateY(0)}    to{opacity:0;transform:translateY(-38px)} }
  @keyframes notifSlideIn { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes bounceUp     { 0%,100%{transform:translateY(0)}           50%{transform:translateY(-9px)} }
  @keyframes appRise      { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes toastSlide   { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  ::-webkit-scrollbar { display:none; }
`;

/* ─── Main ───────────────────────────────────────────────────────────────── */
export default function CampusPulse() {
  const [phoneState, setPhoneState] = useState("lock");
  const [unlocking,  setUnlocking]  = useState(false);
  const [sleeping,   setSleeping]   = useState(false);

  const [rsvpd,       setRsvpd]       = useState(new Set());
  const [savedSet,    setSavedSet]    = useState(new Set([1]));
  const [reminders,   setReminders]   = useState(new Set([1]));
  const [geoVisible,  setGeoVisible]  = useState(true);
  const [tab,         setTab]         = useState("discover");

  const [expandedId,     setExpandedId]     = useState(null);
  const [reminderForId,  setReminderForId]  = useState(null);
  const [shareForId,     setShareForId]     = useState(null);
  const [friendIdx,      setFriendIdx]      = useState(null);
  const [toast,          setToast]          = useState(null);

  const geoRsvpd = rsvpd.has(1);

  const showToast = (msg, type="success") => {
    setToast({msg,type});
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = (id) => {
    const was = savedSet.has(id);
    setSavedSet(p => { const n=new Set(p); was?n.delete(id):n.add(id); return n; });
    if (was) {
      setReminders(p => { const n=new Set(p); n.delete(id); return n; });
      showToast("Removed from saved","info");
    } else {
      setReminderForId(id);
    }
  };

  const handleRsvp = (id) => {
    setRsvpd(p => {
      const n = new Set(p);
      if (n.has(id)) {
        n.delete(id);
        showToast("RSVP cancelled","info");
      } else {
        n.add(id);
        setSavedSet(s => new Set([...s,id]));
        setReminders(r => new Set([...r,id]));
        const ev = EVENTS.find(e=>e.id===id);
        showToast(`You're going to ${ev?.title}! Reminder set.`,"rsvp");
        setExpandedId(null);
      }
      return n;
    });
  };

  const handleSetReminder = (id, type) => {
    setReminders(p => new Set([...p,id]));
    setReminderForId(null);
    const ev = EVENTS.find(e=>e.id===id);
    const lbl = type==="BOTH"?"day before + 1 hour before":type==="1DAY"?"1 day before":"1 hour before";
    showToast(`Reminder set for "${ev?.title}" · ${lbl}`,"success");
  };

  const handlePower = () => {
    if (phoneState==="off") { setSleeping(false); setPhoneState("lock"); }
    else { setSleeping(true); setTimeout(() => { setPhoneState("off"); setSleeping(false); }, 300); }
  };

  const handleUnlock = () => {
    if (phoneState!=="lock") return;
    setUnlocking(true);
    setTimeout(() => { setPhoneState("app"); setUnlocking(false); }, 380);
  };

  const showLock = phoneState==="lock" || unlocking;
  const showOff  = phoneState==="off";

  const expandedEvent = EVENTS.find(e=>e.id===expandedId);
  const reminderEvent = EVENTS.find(e=>e.id===reminderForId);
  const shareEvent    = EVENTS.find(e=>e.id===shareForId);
  const viewFriend    = friendIdx!==null ? FRIENDS_LIST[friendIdx] : null;

  const sp = { saved:savedSet, rsvpd, onSave:handleSave, onTap:setExpandedId };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"1.5rem 0", minHeight:"100vh", background:"#050509" }}>

        <div style={{ position:"relative", width:375 }}>
          {/* Vol up */}
          <div style={{ position:"absolute", left:-7, top:140, width:5, height:34, background:"#161626", borderRadius:"4px 0 0 4px" }} />
          {/* Vol down */}
          <div style={{ position:"absolute", left:-7, top:185, width:5, height:34, background:"#161626", borderRadius:"4px 0 0 4px" }} />
          {/* Power */}
          <div onClick={handlePower}
            onMouseEnter={e=>e.currentTarget.style.background="#2E2E4E"}
            onMouseLeave={e=>e.currentTarget.style.background="#161626"}
            title={phoneState==="off"?"Wake phone":"Sleep phone"}
            style={{ position:"absolute", right:-7, top:158, width:5, height:58, background:"#161626", borderRadius:"0 4px 4px 0", cursor:"pointer", transition:"background .15s" }} />

          {/* Phone */}
          <div style={{ width:375, borderRadius:48, border:`2px solid ${D.border}`, background:D.bg, height:854, display:"flex", flexDirection:"column", overflow:"hidden", position:"relative" }}>

            {/* App */}
            <div style={{ display:"flex", flexDirection:"column", height:"100%", animation:phoneState==="app"&&!unlocking?"appRise .35s ease both":"none" }}>
              {/* Status bar */}
              <div style={{ padding:"16px 28px 4px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
                <span style={{ fontSize:13, fontWeight:700, color:D.text, ...DM }}>9:41</span>
                <div style={{ display:"flex", gap:5 }}>
                  <svg width="16" height="11" viewBox="0 0 16 11"><rect x="0" y="7" width="3" height="4" rx=".8" fill={D.text}/><rect x="4.2" y="4.5" width="3" height="6.5" rx=".8" fill={D.text}/><rect x="8.4" y="2" width="3" height="9" rx=".8" fill={D.text}/><rect x="12.6" y="0" width="3" height="11" rx=".8" fill={D.text}/></svg>
                  <svg width="25" height="11" viewBox="0 0 25 11"><rect x="0" y="1" width="21" height="9" rx="2" stroke={D.text} strokeWidth="1.2" fill="none"/><rect x="21.5" y="3.5" width="2.5" height="4" rx="1" fill={D.text}/><rect x="1.3" y="2.3" width="17.5" height="6.4" rx="1.2" fill={D.text}/></svg>
                </div>
              </div>
              {/* App header */}
              <div style={{ padding:"6px 18px 8px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <div style={{ width:35, height:35, borderRadius:11, background:D.purple, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3.8" fill="white"/><circle cx="10" cy="10" r="7.5" stroke="white" strokeWidth="1.3" strokeDasharray="2.5 2"/></svg>
                  </div>
                  <span style={{ fontSize:19.5, fontWeight:800, color:D.text, letterSpacing:-.6, ...SY }}>CampusPulse</span>
                </div>
                <div style={{ position:"relative", width:36, height:36, borderRadius:"50%", background:D.s1, border:`1px solid ${D.border}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none"><path d="M8.5 2C6.29 2 4.5 3.79 4.5 6v2.5L3 10.5h11L12.5 8.5V6C12.5 3.79 10.71 2 8.5 2z" stroke={D.text} strokeWidth="1.3" fill="none" strokeLinejoin="round"/><path d="M7 10.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5" stroke={D.text} strokeWidth="1.3" fill="none"/></svg>
                  <div style={{ position:"absolute", top:6, right:6, width:7, height:7, borderRadius:"50%", background:D.hot, border:`1.5px solid ${D.bg}` }} />
                </div>
              </div>

              {/* Geo banner */}
              {geoVisible && (
                <div style={{ margin:"0 12px 8px", borderRadius:14, background:geoRsvpd?"#0A2D1A":D.purpleDim, padding:"12px 14px", display:"flex", alignItems:"center", gap:9, flexShrink:0, border:`1px solid ${geoRsvpd?D.green:D.purple}40` }}>
                  <div style={{ width:9, height:9, borderRadius:"50%", background:geoRsvpd?D.green:D.hot, flexShrink:0, animation:geoRsvpd?"none":"cpPulse 1.6s infinite" }} />
                  <div style={{ flex:1, minWidth:0, cursor:"pointer" }} onClick={() => setExpandedId(1)}>
                    <div style={{ fontSize:12, fontWeight:700, color:"#fff", letterSpacing:".3px", ...DM }}>
                      {geoRsvpd?"RSVP Confirmed · Tech Club BBQ":"Live nearby · Tech Club BBQ"}
                    </div>
                    <div style={{ fontSize:11, color:geoRsvpd?"#86EFAC":"#C4A0F0", marginTop:1, ...DM }}>
                      {geoRsvpd?"See you at 12:00 PM · Great Court":"Starts in 8 min · Shirley + Vyshnav going · tap for details"}
                    </div>
                  </div>
                  {!geoRsvpd && (
                    <button onClick={() => handleRsvp(1)} style={{ background:D.purple, border:"none", color:"#fff", padding:"8px 14px", borderRadius:9, fontSize:12, fontWeight:700, cursor:"pointer", minHeight:36, flexShrink:0, ...DM }}>
                      I'm In
                    </button>
                  )}
                  <button onClick={() => setGeoVisible(false)} style={{ background:"none", border:"none", color:D.sub, fontSize:20, cursor:"pointer", padding:0, lineHeight:1, minWidth:28, minHeight:28, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
                </div>
              )}

              {/* Screen */}
              <div style={{ flex:1, overflowY:"auto", overflowX:"hidden" }}>
                {tab==="discover" && <Discover {...sp} />}
                {tab==="calendar" && <CalendarScreen rsvpd={rsvpd} onTap={setExpandedId} />}
                {tab==="social"   && <SocialScreen rsvpd={rsvpd} onTap={setExpandedId} onQuickRsvp={handleRsvp} onViewFriend={setFriendIdx} />}
                {tab==="map"      && <MapView onTap={setExpandedId} />}
                {tab==="saved"    && <SavedScreen saved={savedSet} rsvpd={rsvpd} reminders={reminders} onSave={handleSave} onTap={setExpandedId} />}
              </div>

              {/* Bottom nav */}
              <div style={{ display:"flex", background:D.bg, borderTop:`1px solid ${D.border}`, padding:"9px 0 22px", flexShrink:0 }}>
                {["discover","calendar","social","map","saved"].map(id => {
                  const labels = {discover:"Discover",calendar:"Calendar",social:"Social",map:"Map",saved:"Saved"};
                  const active = tab===id;
                  const badge  = id==="saved"?savedSet.size:0;
                  return (
                    <button key={id} onClick={() => setTab(id)} style={{ flex:1, background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"2px 0", color:active?D.purple:D.sub, position:"relative" }}>
                      <NavIcon id={id} active={active} />
                      <span style={{ fontSize:9, fontWeight:600, letterSpacing:".1px", ...DM }}>{labels[id]}</span>
                      {badge>0 && (
                        <div style={{ position:"absolute", top:0, right:"calc(50% - 17px)", width:16, height:16, borderRadius:"50%", background:D.purple, color:"#fff", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{badge}</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Overlays */}
            {expandedEvent && (
              <EventModal event={expandedEvent} saved={savedSet.has(expandedEvent.id)} rsvpd={rsvpd.has(expandedEvent.id)}
                onSave={() => handleSave(expandedEvent.id)} onRsvp={() => handleRsvp(expandedEvent.id)}
                onShare={() => { setExpandedId(null); setShareForId(expandedEvent.id); }}
                onClose={() => setExpandedId(null)} />
            )}
            <ReminderSheet event={reminderEvent}
              onSet={type => handleSetReminder(reminderEvent?.id, type)}
              onSkip={() => { setReminderForId(null); showToast(`"${reminderEvent?.title}" saved`,"info"); }} />
            <ShareSheet event={shareEvent} onClose={() => setShareForId(null)}
              onShare={name => { setShareForId(null); showToast(`Shared with ${name} ✓`,"share"); }} />
            {viewFriend && <FriendSchedule friend={viewFriend} onClose={() => setFriendIdx(null)} />}
            {toast && <Toast msg={toast.msg} type={toast.type} />}
            {showLock && <LockScreen rsvpd={geoRsvpd} onRsvp={() => handleRsvp(1)} onUnlock={handleUnlock} animOut={unlocking} />}
            <div onClick={showOff?handlePower:undefined} style={{ position:"absolute", inset:0, background:"#000", zIndex:40,
              opacity:sleeping?1:showOff?1:0, animation:sleeping&&!showOff?"sleepFade .3s ease forwards":"none",
              pointerEvents:showOff?"auto":sleeping?"auto":"none", transition:showOff||sleeping?"none":"opacity .01s .3s" }}>
              {showOff && <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100%" }}><span style={{ fontSize:10, color:"#1A1A2A", ...DM }}>tap to wake</span></div>}
            </div>

          </div>{/* phone */}
        </div>{/* wrapper */}

        {/* Usage hints */}
        <div style={{ marginTop:20, display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center", padding:"0 16px" }}>
          {[["Power button →","sleep / wake"],["Slide to unlock","enter app"],["Tap any event","open details"],["Save bookmark","set reminder"]].map(([a,d]) => (
            <div key={a} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <div style={{ width:4, height:4, borderRadius:"50%", background:"#2A2A44" }} />
              <span style={{ fontSize:10, color:"#2E2E4E", fontFamily:"DM Sans,system-ui,sans-serif" }}>
                <strong style={{ color:"#4A4A6A" }}>{a}</strong> — {d}
              </span>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}
