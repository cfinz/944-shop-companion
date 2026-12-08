/* 944 Shop Companion: an offline reader for the Clark's Garage 944 shop manual.
   Content © Clark Fletcher / Clark's Garage, used with the permission of the site's current owner.
   App code: MIT License. */
(function(){
"use strict";
const LIVE = "https://clarks-garage.com/";
const IN_ARTIFACT = !!(window.claude && window.claude.use); // Claude artifact preview: some large files are served from the live site
const IN_APP = /944ShopApp/.test(navigator.userAgent);   // the Android app (phone, tablet or TV)
const IS_TV = /944ShopTV/.test(navigator.userAgent);
const PDF_BASE = (IN_ARTIFACT || IN_APP) ? LIVE : "content/"; // PDFs open in the browser from the live site there
if (IN_APP) document.documentElement.classList.add("android");
if (IS_TV) document.documentElement.classList.add("tv");

/* ---------- Shop manual table of contents (mirrors the site's index page) ---------- */
const SM = [
 {id:"engine",name:"Engine",items:[[null,"Air Filter Housing Removal and Installation","af-01.htm"],["Balance Shaft","History","eng-07.htm"],["Balance Shaft","Belt - General Information","eng-04.htm"],["Balance Shaft","Belt Removal","eng-05.htm"],["Balance Shaft","Belt Installation","eng-06.htm"],["Balance Shaft","Belt Tensioning","eng-10.htm"],["Balance Shaft","Sprocket Installation and Alignment Check","eng-08.htm"],["Balance Shaft","Oil Seal Replacement","eng-14.htm"],["Camshaft","Camshaft Assembly Installation","cam-02.htm"],["Camshaft","Camshaft Assembly Oil Seal Replacement","cam-03.htm"],["Camshaft","Camshaft Assembly Removal","cam-01.htm"],["Camshaft","Timing Belt General Information","eng-04.htm"],["Camshaft","Timing Belt Installation","eng-06.htm"],["Camshaft","Timing Belt Removal","eng-05.htm"],["Camshaft","Timing Belt and Balance Shaft Belt Tensioning","eng-10.htm"],["Camshaft","Chain Tensioner Replacement (16V)","cam-04.htm"],["Cooling System","Diagram and Description - 944","cool-09.htm"],["Cooling System","Diagram and Description - 944 Turbo","cool-10.htm"],["Cooling System","System Draining, Filling, and Venting","cool-02.htm"],["Cooling System","Fan Operation and Troubleshooting","cool-01.htm"],["Cooling System","Troubleshooting Cooling System Problems","cool-03.htm"],["Cooling System","Radiator Removal and Installation","cool-04.htm"],["Cooling System","Thermofan Switch Replacement","cool-05.htm"],["Cooling System","Thermostat Information, Testing, and Replacement","cool-08.htm"],["Cooling System","Water Pump Information and Replacement","cool-07.htm"],["Crankshaft","Front Oil Seal Replacement","lube-08.htm"],["Crankshaft","Rear Oil Seal Replacement","under_construction.htm"],["Crankshaft","Crank Scraper Installation","eng-21.htm"],["Cylinder Head and Head Gasket","Cylinder Head and Head Gasket Installation","cyl-02.htm"],["Cylinder Head and Head Gasket","Cylinder Head and Head Gasket Removal","cyl-01.htm"],["Cylinder Head and Head Gasket","Torque Specifications and Tightening Sequence","cyl-03.htm"],["Engine Mounts","Checking","eng-11.htm"],["Engine Mounts","Replacement","eng-12.htm"],[null,"Engine Removal","eng-01.htm"],[null,"Engine Installation","eng-02.htm"],[null,"Exhaust System Removal and Installation","exh-01.htm"],[null,"Flywheel Lock Installation","eng-03.htm"],[null,"Intake Manifold Removal and Installation","fuel-09.htm"],[null,"Oil and Filter Replacement","eng-17.htm"],["Oil Cooler","General Information and Seal Replacement","lube-01.htm"],["Oil Cooler","Oil Cooler Pressure Testing - Normally Aspirated Cars","lube-10.htm"],["Oil Cooler","New Style Oil Cooler O-Rings","lube-09.htm"],[null,"Oil Flow Diagram","lube-11.htm"],[null,"Oil Pan Gasket Replacement","lube-06.htm"],["Oil Pressure","General Information and Troubleshooting","lube-03.htm"],["Oil Pressure","Oil Pressure Relief Valve General Information","lube-02.htm"],["Oil Pressure","Sensor Replacement","lube-05.htm"],[null,"Oil Pump Removal and Installation","lube-07.htm"],[null,"Starting and Running Troubleshooter","eng-15.htm"],["Top Dead Center (TDC)","Locating and Setting Engine to TDC","eng-13.htm"],["Turbocharger","Replacement (Including Tips for Aftermarket Turbos)","eng-16.htm"],["Turbocharger","K26 Turbocharger Identification","eng-19.htm"],["Wastegate","Checking","exh-02.htm"],["Wastegate","Fabricating and Installing Shims","exh-04.htm"],["Wastegate","Removal and Installation","exh-03.htm"]]},
 {id:"fuel",name:"Fuel & Ignition",items:[["Air Flow Sensor","Operation and Testing","elect-22.htm"],["Air Flow Sensor","Removal and Installation","af-01.htm"],[null,"Distributor Cap and Rotor Replacement","ign-01.htm"],[null,"DME (Fuel Pump) Relay Technical Information and Testing","fuel-05.htm"],["Fuel and Vacuum Line Routing","1985.5 and Newer (Normally-Aspirated)","fuel-13.htm"],["Fuel and Vacuum Line Routing","16V Cars","fuel-14.htm"],["Fuel and Vacuum Line Routing","944 Turbo","fuel-15.htm"],[null,"Fuel Filter Replacement","fuel-03.htm"],["Fuel Injector","General Information","fuel-12.htm"],["Fuel Injector","Fuel Injector and Fuel Rail Removal and Installation","fuel-02.htm"],[null,"Fuel Gauge Indication Problems and Repair","elect-13.htm"],["Fuel Pressure","Checking","fuel-01.htm"],["Fuel Pressure","Adapter for Non-Metric Thread Fuel Pressure Gauges","fuel-20.htm"],[null,"Fuel Pressure Regulator Information and Replacement","fuel-07.htm"],["Fuel Pump","Checking Pump Delivery Rate","fuel-04.htm"],["Fuel Pump","Fuel Pump Replacement","fuel-10.htm"],["Fuel Pump","Suction Strainer Removal, Cleaning, and Replacement","fuel-19.htm"],[null,"Fuel System Leakdown Test","fuel-17.htm"],["Idle","Idle Speed Adjustment","fuel-08.htm"],["Idle","Idle Control Motor (Idle Stabilizer) Replacement","fuel-21.htm"],["Ignition","Ignition Switch and Wiring Test","elect-17.htm"],["Ignition","Ignition Switch Replacement","elect-25.htm"],["Ignition","Ignition System Troubleshooting","ign-04.htm"],[null,"Spark Plugs - Checking and Replacement","eng-18.htm"],[null,"Speed / Reference Sensors - Information, Checking, Replacement, and Adjustment","ign-02.htm"]]},
 {id:"electrical",name:"Electrical",items:[[null,"Alarm System Bypassing","elect-23.htm"],[null,"Alternator Replacement","elect-01.htm"],["Battery","Battery Checks","elect-15.htm"],["Battery","Battery Tray Leaks / Repair","body-06.htm"],["Battery","Excessive Battery Discharge Rate","elect-26.htm"],[null,"Clock Removal and Replacement","body-08.htm"],[null,"Cruise Control Information and Repair","elect-04.htm"],["Engine Computers (DME and KLR)","Chip Installation (Including KLR chip for Turbos)","dme-02.htm"],["Engine Computers (DME and KLR)","Computer Removal and Installation","dme-01.htm"],["Engine Computers (DME and KLR)","DME Wiring Diagram - 944","dme-04.htm"],["Engine Computers (DME and KLR)","DME Wiring Diagram - 944 Turbo","dme-03.htm"],["Fuses","Pre-1985.5 Fuse List","elect-10.htm"],["Fuses","1985.5 and Newer Fuse List","elect-11.htm"],["Gauges","Pre-1985.5 Gauge Removal","elect-06.htm"],["Gauges","1985.5 and Newer Gauge Removal","elect-07.htm"],["Gauges","Gauge Troubleshooting","elect-19.htm"],["Headlights","Motor Circuit Operation and Repair","body-05.htm"],["Headlights","Motor Removal, Cleaning, and Installation","elect-21.htm"],["Headlights","Operating Mechanism Linkage Lubrication","body-22.htm"],[null,"Odometer Repair","elect-09.htm"],[null,"Oxygen Sensor Information, Testing, and Replacement","fuel-18.htm"],[null,"Rear Hatch Defroster Troubleshooting","elect-05.htm"],["Sensors","Sensor and Gauge Information, Troubleshooting, and Testing","elect-19.htm"],["Sensors","Throttle Position Switch Information, Troubleshooting, Replacement, and Adjustment","fuel-06.htm"],["Speedometer","Speedometer, Gear Ratio, and Tire Size Calculator","trans-01.htm"],["Speedometer","Speedometer, Gear Ratio, and Tire Size Manual Calculations","trans-02.htm"],["Starter","Checking Starter Operation","elect-16.htm"],["Starter","Removal and Installation","elect-02.htm"],[null,"Turn Signals - Common Problems and Repairs","ts-09.htm"]]},
 {id:"body",name:"Body & Interior",items:[[null,"Air Bag System Testing","elect-14.htm"],[null,"Air Bag Warning Light Reset","elect-12.htm"],[null,"Bumper Cover Removal (951)","body-14.htm"],[null,"Cargo Cover Repair","body-28.htm"],["Color Codes","Interior Color Codes","body-27.htm"],["Color Codes","Exterior Paint Codes","body-02.htm"],["Dash","Replacement (Pre-1985.5)","body-26.htm"],["Dash","Replacement (1985.5 and Newer)","body-24.htm"],[null,"Door Handle Removal, Installation, and Adjustment","body-12.htm"],[null,"Door Panel Removal and Installation","body-11.htm"],["Heating, Ventilation, and A/C","Air Conditioning System Operation and Troubleshooting","hvac-02.htm"],["Heating, Ventilation, and A/C","Heater Core Removal and Replacement","hvac-03.htm"],["Heating, Ventilation, and A/C","Heater Malfunctions","hvac-01.htm"],["Heating, Ventilation, and A/C","Temperature Control Unit Removal and Replacement","body-08.htm"],[null,"Hood Crest Removal and Installation","body-13.htm"],[null,"Hood Insulation Removal","body-18.htm"],[null,"Hood Strut Information and Replacement","body-19.htm"],[null,"Mirror Removal and Installation","body-10.htm"],[null,"Nose Panel (Between Headlights) Removal and Installation","body-09.htm"],["Paint","Paint Codes","body-02.htm"],["Paint","Painting a 944","body-21.htm"],["Rear Hatch","Repairing a Squeaking or Rattling Rear Hatch","body-17.htm"],["Rear Hatch","Rear Hatch Strut Replacement","body-23.htm"],["Stereo","Head Unit and Speaker Replacement Guide","elect-03.htm"],["Stereo","Rear Speaker Replacement","elect-24.htm"],[null,"Steering Wheel Removal and Installation","body-25.htm"],[null,"Stone Guard Removal and Installation","body-20.htm"],["Sunroof","Operation, Troubleshooting, and Repair","body-03.htm"],["Sunroof","Sunroof Component Testing","elect-18.htm"],["Sunroof","Plastic Gear Replacement","body-04.htm"],[null,"Windows (Electric) Troubleshooting and Switch Repair","elect-20.htm"]]},
 {id:"drivetrain",name:"Transmission & Clutch",items:[["Clutch","Clutch Disc Wear Check","clutch-03.htm"],["Clutch","Clutch Replacement","clutch-01.htm"],["Clutch","Clutch Master Cylinder Replacement","clutch-04.htm"],["Clutch","Slave Cylinder Replacement and Bleeding","clutch-02.htm"],["Transmission","Transmission Information","trans-04.htm"],["Transmission","Changing Manual Transmission Fluid","trans-06.htm"],["Transmission","Shift Lever and Shift Linkage Repair and Replacement","trans-07.htm"],["Transmission","Transmission Removal and Installation","trans-03.htm"],["Transmission","Torque Tube Removal, Rebuilding, and Installation","trans-05.htm"]]},
 {id:"chassis",name:"Brakes & Suspension",items:[["Brakes","Checking the Brake System","brake-07.htm"],["Brakes","Checking Brake Pad Thickness and Brake Pad Replacement","brake-02.htm"],["Brakes","Fluid Replacement and Bleeding","brake-01.htm"],["Brakes","Master Cylinder Replacement","brake-06.htm"],["Brakes","Parking Brake Adjustment","brake-05.htm"],["Brakes","Rotors - Inspecting and Replacing","brake-04.htm"],["Brakes","Upgrades","under_construction.htm"],["Control Arms","General Information, Rebuilding, and Aftermarket Replacements","susp-10.htm"],["Control Arms","Removal and Installation","susp-07.htm"],["CV Joints","CV Joint Boot Inspection","susp-14.htm"],["CV Joints","General Information, Removal, Installation, and Maintenance","susp-01.htm"],[null,"Front Strut Removal and Installation","susp-02.htm"],[null,"Power Steering Pump Replacement","steer-02.htm"],["Power Steering Rack","Rebuilding","steer-03.htm"],["Power Steering Rack","Replacement","steer-01.htm"],[null,"Rear Shock Replacement","susp-03.htm"],[null,"Suspension Upgrades","susp-15.htm"],["Sway Bars","Front Sway Bar Removal and Installation","susp-12.htm"],["Sway Bars","Rear Sway Bar Removal and Installation","susp-05.htm"],[null,"Torsion Bar Removing, Replacing, and Reindexing","susp-06.htm"],["Wheel Bearings","Front - Checking, Adjustment, Repacking, and Replacement","susp-08.htm"],["Wheel Bearings","Rear Bearing Replacement - Steel Trailing Arms","susp-09.htm"],["Wheel Bearings","Rear Bearing Replacement - Aluminum Trailing Arms","susp-11.htm"]]},
 {id:"troubleshooting",name:"Troubleshooting",items:[[null,"TS-01 Engine (includes oil pressure problems)","ts-01.htm"],[null,"TS-02 Cooling System","ts-02.htm"],[null,"TS-03 Fuel System","ts-03.htm"],[null,"TS-04 Clutch","ts-04.htm"],[null,"TS-05 Manual Transmission","ts-05.htm"],[null,"TS-06 Automatic Transmission","ts-06.htm"],[null,"TS-07 Brakes","ts-07.htm"],[null,"TS-08 Suspension and Steering","ts-08.htm"],[null,"TS-09 Electrical (including instruments)","ts-09.htm"],[null,"TS-10 Heating, Ventilation, and A/C","ts-10.htm"]]},
 {id:"misc",name:"Miscellaneous",items:[[null,"951 Engine Performance Modifications","951_eng_perfmod.htm"],["Bolts","Allen Head and Cheesehead Bolt Removal","bolt-01.htm"],[null,"Constructing a Camera Bar","misc-01.htm"],[null,"Jacking a 944 / Placing a 944 on Jack Stands","body-07.htm"],[null,"Maintenance Schedule","maint-01.htm"],[null,"Option Codes","body-01.htm"],[null,"Sealants","info-02.htm"],[null,"Towing Information and Towing Eye","under_construction.htm"],["Parts Catalogs (PDF)","924 - 1976 to 1979","924-76to79.pdf"],["Parts Catalogs (PDF)","924 - 1980 to 1985","924-80to85.pdf"],["Parts Catalogs (PDF)","924S - 1986 to 1988","924S-86to88.pdf"],["Parts Catalogs (PDF)","944 - 1982 to 1985","944-82to85.pdf"],["Parts Catalogs (PDF)","944 - 1985 to 1988","944-85to88.pdf"],["Parts Catalogs (PDF)","944 - 1989 to 1991","944-89to91.pdf"],["Parts Catalogs (PDF)","968","968.pdf"]]}
];
const SITE = [
 {name:"Start here",items:[["Welcome and memorial note","home2.htm"],["Purchasing a 944","purchase.htm"],["Working on Your Car","work.htm"],["944 Technical Information (specs by model)","tech.htm"],["Timing Belt Tensioner Failure","tensioner.htm"],["Clark's 944 Turbo","my944.htm"]]},
 {name:"944 Turbo FAQ",items:[["944 Turbo FAQ","951faq.htm"],["944 FAQ (link page)","944faqlink.htm"]]},
 {name:"Parts, tools and shops",items:[["Parts and Tool Sources","parts.htm"],["944 Garage Warehouse","eurohome.htm"],["Repair facilities: world index","repair-facilities/world-menu.htm"],["Repair facilities: North America","repair-facilities/north-america-menu.htm"]]},
 {name:"Links and more",items:[["Links","links.htm"],["Photo Gallery","photo.htm"],["Supporting the site","shop-manual/support.htm"],["Site revisions","webrev.htm"]]}
];
const STARTER = [
 ["Timing belt and balance shaft belts, with tensioner check","shop-manual/eng-05.htm"],
 ["Water pump and thermostat (do with the belts)","shop-manual/cool-07.htm"],
 ["Cam, crank and balance shaft front seals","shop-manual/cam-03.htm"],
 ["Oil cooler seals (new-style O-rings)","shop-manual/lube-09.htm"],
 ["Coolant drain, fill and bleed","shop-manual/cool-02.htm"],
 ["Engine mounts: check and replace","shop-manual/eng-11.htm"],
 ["Oil and filter change","shop-manual/eng-17.htm"],
 ["Spark plugs, distributor cap and rotor","shop-manual/ign-01.htm"],
 ["Fuel filter","shop-manual/fuel-03.htm"],
 ["Brake fluid flush and bleed","shop-manual/brake-01.htm"],
 ["Brake pads and rotors","shop-manual/brake-02.htm"],
 ["Clutch slave cylinder and bleed","shop-manual/clutch-02.htm"],
 ["Manual transmission fluid","shop-manual/trans-06.htm"],
 ["Control arm bushings / ball joints","shop-manual/susp-10.htm"],
 ["CV boot inspection","shop-manual/susp-14.htm"],
 ["Battery tray rust check","shop-manual/body-06.htm"],
 ["Headlight linkage lubrication","shop-manual/body-22.htm"],
 ["Hood and hatch struts","shop-manual/body-19.htm"]
];

/* ---------- Content (loaded from data/) ---------- */
let PAGES = {}, FILES = new Set(), PRICES = {};
const ITEMS = [], BYKEY = new Map();
function codeOf(f){ if(/\.pdf$/.test(f)) return "PDF"; const m=f.match(/^([a-z]+)-(\d+)\.htm$/); return m?(m[1]+"-"+m[2]).toUpperCase():(f==="under_construction.htm"?"WIP":""); }
function tagsOf(g,t,f){
  const s=(g||"")+" "+t, tg={};
  if(/turbo|951|wastegate|k26/i.test(s) && !/including klr chip/i.test(s)) tg.turbo=1;
  if(/16V/.test(s)) tg.v16=1;
  if(/normally.aspirated/i.test(s) || /- 944$/.test(t)) tg.na=1;
  if(/Pre-1985\.5/.test(s)) tg.pre85=1;
  const m=f.match(/^944-(\d\d)to(\d\d)\.pdf$/); if(m) tg.range=[1900+ +m[1],1900+ +m[2]];
  if(/^(924|968)/.test(f)) tg.other=1;
  return tg;
}
function kindOf(key){ return PAGES[key]?"page":FILES.has("content/"+key)?"file":"live"; }
function buildIndex(){
  SM.forEach(c=>c.items.forEach(([g,t,f])=>{
    const key="shop-manual/"+f;
    const it={key,cat:c.id,catName:c.name,group:g,title:t,code:codeOf(f),tags:tagsOf(g,t,f),wip:f==="under_construction.htm",kind:kindOf(key)};
    ITEMS.push(it); if(!BYKEY.has(key)) BYKEY.set(key,it);
  }));
  const listed=new Set(ITEMS.map(i=>i.key));
  SITE.forEach(s=>s.items.forEach(([t,p])=>{ listed.add(p); }));
  const extra=Object.keys(PAGES).filter(k=>!listed.has(k)&&k!=="shop-manual/repair-procedure-index4.htm"&&k!=="shop-manual/under_construction.htm").sort();
  if(extra.length) SITE.push({name:"More pages from the site",items:extra.map(k=>[cleanTitle(PAGES[k].h1||PAGES[k].t||k),k])});
  SITE.forEach(s=>s.items.forEach(([t,p])=>{
    const it={key:p,cat:"site",catName:"Site",group:s.name,title:t,code:"",tags:{},site:true,kind:kindOf(p)};
    ITEMS.push(it); if(!BYKEY.has(p)) BYKEY.set(p,it);
  }));
}
function cleanTitle(s){ return String(s||"").replace(/\s+/g," ").trim(); }
function itemFor(key){
  if(BYKEY.has(key)) return BYKEY.get(key);
  const pg=PAGES[key];
  return {key,cat:"site",catName:"Site",group:null,title:pg?cleanTitle(pg.h1||pg.t):key,code:codeOf(key.split("/").pop()),tags:{},site:true,kind:kindOf(key)};
}

/* ---------- State ---------- */
const KEYS=["favs","recent","notes","tasks","car","parts","log","steps","maint","ach","fuel","fleet","labels","bags"];
const DEF={favs:[],recent:[],notes:{},tasks:[],car:{model:"8v",year:1988,fitOnly:false},parts:[],log:[],steps:{},maint:{},ach:{},fuel:[],fleet:{cars:{},order:[]},labels:{codes:{},pre:{},n:0},bags:{},ui:{tab:"manual",cat:"engine",gtab:"torque",garage:false}};
const S=JSON.parse(JSON.stringify(DEF));
function lsGet(k){try{const v=localStorage.getItem("cg944:"+k);return v?JSON.parse(v):null}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem("cg944:"+k,JSON.stringify(v))}catch(e){}}
[...KEYS,"ui"].forEach(k=>{const v=lsGet(k); if(v!=null) S[k]=v;});
function normalizeState(){
  if(!S.car||typeof S.car!=="object") S.car=JSON.parse(JSON.stringify(DEF.car));
  ["tasks","parts","log","fuel"].forEach(k=>{ if(!Array.isArray(S[k])) S[k]=[]; }); ["steps","maint","ach","labels","bags"].forEach(k=>{ if(!S[k]||typeof S[k]!=="object"||Array.isArray(S[k])) S[k]={}; });
  if(!S.fleet||typeof S.fleet!=="object"||Array.isArray(S.fleet)) S.fleet={cars:{},order:[]};
  if(!S.fleet.cars||typeof S.fleet.cars!=="object") S.fleet.cars={}; if(!Array.isArray(S.fleet.order)) S.fleet.order=[];
  if(!S.car.id) S.car.id="main";
}
normalizeState();
/* Night Shift (dark) is the default look; "system" follows the device. */
function themeAttr(){ const t=(S.ui&&S.ui.theme)||"dark"; return t==="system"?null:t; }
if(themeAttr()) document.documentElement.setAttribute("data-theme",themeAttr());

/* ---------- Optional account sync (only inside a Claude artifact) ---------- */
let db=null, uid=null, sync="local";
const dirty={}, inflight={}, again={}, timers={}, localAt=lsGet("at")||{}; let syncErr="";
function setSync(s){ sync=s; const el=document.getElementById("syncline"); if(el) el.replaceWith(syncEl()); }
/* A job's estimate follows the parts on its list: parts already listed fill an empty estimate,
   and parts added, repriced or removed later move the estimate by that amount (manual edits are kept). */
let costSyncing=false;
const partsTotal=k=>Math.round(S.parts.filter(p=>p.k===k).reduce((a,p)=>a+(+p.price||0)*(+p.qty||1),0)*100)/100;
function syncJobCosts(){
  let ch=false;
  (S.tasks||[]).forEach(t=>{
    if(!t.k||t.done) return; const cur=partsTotal(t.k);
    if(t.partsSeen==null){ if(cur&&!(+t.cost)){ t.cost=cur; } t.partsSeen=cur; ch=true; return; }
    const d=Math.round((cur-t.partsSeen)*100)/100; if(!d) return;
    t.cost=Math.max(0,Math.round(((+t.cost||0)+d)*100)/100); t.partsSeen=cur; ch=true;
  });
  return ch;
}
function save(k){
  if((k==="parts"||k==="tasks")&&!costSyncing&&S.parts&&S.tasks){ costSyncing=true; try{ if(syncJobCosts()&&k!=="tasks") save("tasks"); }finally{ costSyncing=false; } }
  lsSet(k,S[k]); localAt[k]=Date.now(); lsSet("at",localAt);
  if(!db) return;
  dirty[k]=true; clearTimeout(timers[k]); timers[k]=setTimeout(()=>flush(k), k==="notes"?900:400);
}
async function flush(k){
  if(!db) return;
  if(inflight[k]){again[k]=true;return}
  inflight[k]=true;
  /* JSON round trip drops undefined values, which the account store refuses. */
  try{ await db.doc("data/users/"+uid+"/"+k).set({v:JSON.parse(JSON.stringify(S[k]??null)),at:localAt[k]||Date.now()}); syncErr=""; if(sync!=="ok") setSync("ok"); }
  catch(e){ syncErr=k+": "+((e&&(e.code||e.message))||"error"); if(e&&e.code==="unavailable"){ again[k]=true } else { setSync("warn") } }
  inflight[k]=false;
  if(again[k]){again[k]=false; setTimeout(()=>flush(k),1500)} else dirty[k]=false;
}
async function initSync(){
  if(!window.claude||!window.claude.use){ setSync(navigator.serviceWorker?"device":"local"); return }
  try{
    const [d,u]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);
    if(!d||!u){setSync("local");return}
    uid=await u.id(); if(!uid){setSync("local");return}
    db=d; setSync("connecting");
    const t=setTimeout(()=>{ if(sync==="connecting") setSync("warn") },10000);
    KEYS.forEach(k=>{
      db.doc("data/users/"+uid+"/"+k).onSnapshot(snap=>{
        if(snap.metadata.hasPendingWrites||dirty[k]) return;
        // An account copy older than this device's last change (an echo of an earlier write, or a write that never
        // reached the account): keep the device's copy and send it up.
        if(snap.exists&&((snap.data()||{}).at||0)<(localAt[k]||0)){ if(!snap.metadata.fromCache&&!inflight[k]&&!timers[k+"_up"]){ timers[k+"_up"]=setTimeout(()=>{ delete timers[k+"_up"]; if(((snap.data()||{}).at||0)<(localAt[k]||0)&&!dirty[k]){ dirty[k]=true; flush(k); } },1500); } return; }
        if(!snap.metadata.fromCache){ clearTimeout(t); if(sync!=="ok") setSync("ok"); }
        if(snap.exists){
          const v=snap.data().v;
          if(JSON.stringify(v)!==JSON.stringify(S[k])){ S[k]=v; normalizeState(); lsSet(k,v); softRender(k); }
        } else if(!snap.metadata.fromCache){
          if(JSON.stringify(S[k])!==JSON.stringify(DEF[k])) save(k);
        }
      }, ()=>{ clearTimeout(t); setSync("warn"); });
    });
  }catch(e){ setSync("local"); }
}

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s);
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const ICON={
 star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 ext:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
 note:'<svg viewBox="0 0 24 24"><path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>',
 cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 down:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 20V9M7 14l5-5 5 5M5 4h14"/></svg>',
 move:'<svg viewBox="0 0 24 24"><path d="M12 3v18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3"/></svg>',
 upA:'<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>',
 downA:'<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
 wrench:'<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.6-.6-.6-2.6z"/></svg>',
 cart:'<svg viewBox="0 0 24 24"><path d="M3 4h2l2 11h11l2-8H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>',
 link:'<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const MODEL_NAME={"8v":"944 (base) · 8V","16v":"944 S · 16V","s2":"944 S2 · 16V","turbo":"944 Turbo","turbos":"944 Turbo S","924s":"924S · 8V"};
const MODEL_SHORT={"8v":"944 · 8V","16v":"944 S","s2":"944 S2","turbo":"944 Turbo","turbos":"944 Turbo S","924s":"924S"};
function carLabel(){return "'"+String(S.car.year).slice(2)+" "+(MODEL_SHORT[S.car.model]||"944")}
function fits(it){
  const t=it.tags||{}, c=S.car;
  const turbo=c.model==="turbo"||c.model==="turbos", v16=c.model==="16v"||c.model==="s2";
  if(t.other && !(c.model==="924s"&&/924S/.test(it.key||""))) return {ok:false,why:"This catalog covers a different model."};
  if(t.turbo && !turbo) return {ok:false,why:"Turbo (951) only."};
  if(t.v16 && !v16) return {ok:false,why:"16-valve cars (944 S, S2) only."};
  if(t.na && turbo) return {ok:false,why:"Normally aspirated cars only."};
  if(t.pre85 && c.year>=1986) return {ok:false,why:"Pre-1985.5 cars only."};
  if(t.range && (c.year<t.range[0]||c.year>t.range[1])) return {ok:false,why:"Covers "+t.range[0]+" to "+t.range[1]+"."};
  return {ok:true};
}
const isFav=k=>S.favs.includes(k);
function fullTitle(it){return it.group&&!it.site&&!it.title.toLowerCase().includes(it.group.toLowerCase().split(" ")[0].toLowerCase())? it.group+": "+it.title : it.title}
function ago(ts){const s=(Date.now()-ts)/1000; if(s<60) return "just now"; if(s<3600) return Math.round(s/60)+" min ago"; if(s<86400) return Math.round(s/3600)+" h ago"; const d=Math.round(s/86400); return d===1?"yesterday":d+" days ago"}
function toast(msg,undo){const h=$("#toastHost");h.innerHTML='<div class="toast" role="status"><span>'+esc(msg)+'</span>'+(undo?'<button type="button" id="undo">Undo</button>':'')+'</div>';if(undo)$("#undo").onclick=()=>{undo();h.innerHTML=""};clearTimeout(toast.t);toast.t=setTimeout(()=>h.innerHTML="",4500)}
function hl(text,terms){let h=esc(text);terms.forEach(t=>{if(t.length<2)return;const re=new RegExp("("+esc(t).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig");h=h.replace(re,"<mark>$1</mark>")});return h}
function openTarget(it){ // what a row's main tap does
  if(it.kind==="page") return 'data-open="'+esc(it.key)+'"';
  return 'data-open="'+esc(it.key)+'"';
}

function rowHTML(it,opts){
  opts=opts||{};
  const f=fits(it), note=(S.notes[it.key]||"").trim();
  const title=opts.full?fullTitle(it):it.title;
  const sub=[];
  if(it.code) sub.push('<span class="code">'+esc(it.code)+'</span>');
  if(opts.crumb) sub.push('<span>'+esc(it.catName+(it.group?" › "+it.group:""))+'</span>');
  if(opts.extra) sub.push('<span>'+esc(opts.extra)+'</span>');
  if(note) sub.push('<span class="badge note">Note</span>');
  if(it.wip) sub.push('<span class="badge">Not written yet</span>');
  else if(it.kind==="live") sub.push('<span class="badge">Online only</span>');
  if(!f.ok) sub.push('<span class="badge">Not for your car</span>');
  return '<li class="row'+(f.ok?'':' dim')+'">'+
    (it.kind==="file"?'<a class="main" href="'+esc(PDF_BASE+it.key)+'" target="_blank" rel="noopener" data-visit="'+esc(it.key)+'" style="text-decoration:none">':'<button class="main" type="button" '+openTarget(it)+'>')+'<span class="t">'+(opts.hl?hl(title,opts.hl):esc(title))+'</span>'+(sub.length?'<span class="s">'+sub.join("")+'</span>':'')+(opts.snip?'<span class="snip">'+opts.snip+'</span>':'')+(it.kind==="file"?'</a>':'</button>')+
    '<button class="iconbtn'+(isFav(it.key)?' on':'')+'" type="button" data-fav="'+esc(it.key)+'" aria-label="'+(isFav(it.key)?'Remove from':'Add to')+' saved" aria-pressed="'+isFav(it.key)+'">'+ICON.star+'</button>'+
  '</li>';
}

/* ---------- Views ---------- */
function creditLine(){ return '<p class="credit-line">Articles, photos and diagrams by Clark Fletcher and contributors, © Clark\'s Garage, used with the permission of the site\'s current owner. <button type="button" data-tab-go="site">About Clark\'s Garage</button></p>'; }
function viewManual(){
  const cat=SM.find(c=>c.id===S.ui.cat)||SM[0];
  let items=cat.items.map(([g,t,f])=>ITEMS.find(i=>i.cat===cat.id&&i.title===t&&i.group===g));
  if(S.car.fitOnly) items=items.filter(i=>fits(i).ok);
  const groups=[], loose=[];
  items.forEach(it=>{ if(it.group){let g=groups.find(x=>x.name===it.group); if(!g){g={name:it.group,items:[]};groups.push(g)} g.items.push(it)} else loose.push(it) });
  const panels=[]; if(loose.length) panels.push({name:cat.name+" procedures",items:loose}); panels.push(...groups);
  return '<section class="view">'+
    '<div><p class="eyebrow">Clark\'s Garage Shop Manual</p><h2 class="sec">'+esc(cat.name)+'</h2></div>'+
    '<div class="chips" role="toolbar" aria-label="Manual chapters">'+SM.map(c=>'<button class="chip" type="button" data-cat="'+c.id+'" aria-pressed="'+(c.id===cat.id)+'">'+esc(c.name)+'<span class="n">'+c.items.length+'</span></button>').join("")+'</div>'+
    (S.car.fitOnly?'<p class="lede">Showing only pages that fit your '+esc(carLabel())+'. Change this in Settings.</p>':'')+
    '<div class="groups">'+panels.map(p=>'<div class="panel" data-group="'+esc(p.name)+'"><h3>'+esc(p.name)+'<small>'+p.items.length+'</small></h3><ul class="rows">'+p.items.map(i=>rowHTML(i)).join("")+'</ul></div>').join("")+'</div>'+
    creditLine()+
  '</section>';
}
function viewSite(){
  return '<section class="view">'+
    '<div class="tribute"><p class="eyebrow">In memory of</p><h3>Clark Fletcher</h3>'+
      '<p>Clark\'s Garage was Clark Fletcher\'s work. He wrote, photographed and organized most of this shop manual himself, with help from fellow owners, so that anyone could keep a 944 on the road. Clark passed away in the fall of 2017. The site is kept online by its current owner in his memory.</p>'+
      '<p class="fine">Every article, photo and diagram in this app comes from <a href="https://clarks-garage.com/" target="_blank" rel="noopener">clarks-garage.com</a> and is © Clark Fletcher / Clark\'s Garage and its contributors. It is included here with the permission of the site\'s current owner. The app\'s own code is open source under the MIT License; that license does not cover the content.</p>'+
      '<div class="actions"><button class="btn small" type="button" data-open="home2.htm">Read the welcome and memorial note</button><a class="btn small" href="https://clarks-garage.com/" target="_blank" rel="noopener">'+ICON.ext+'Visit the live site</a></div>'+
    '</div>'+
    '<div><p class="eyebrow">clarks-garage.com</p><h2 class="sec">Site pages</h2></div>'+
    '<div class="groups">'+SITE.map(s=>'<div class="panel" data-group="'+esc(s.name)+'"><h3>'+esc(s.name)+'<small>'+s.items.length+'</small></h3><ul class="rows">'+s.items.map(([t,p])=>rowHTML(ITEMS.find(i=>i.site&&i.key===p&&i.title===t)||itemFor(p))).join("")+'</ul></div>').join("")+'</div>'+
    '<p class="credit-line">Not included: the site\'s forum (members\' posts) and chat room. Use the live site for those.</p>'+
  '</section>';
}
function viewSaved(){
  const favs=S.favs.map(k=>itemFor(k));
  const rec=S.recent.map(r=>({it:itemFor(r.k),at:r.at})).slice(0,25);
  const noted=Object.keys(S.notes).filter(k=>(S.notes[k]||"").trim()).map(k=>itemFor(k));
  const panel=(name,body,count)=>'<div class="panel"><h3>'+esc(name)+'<small>'+count+'</small></h3>'+body+'</div>';
  return '<section class="view">'+
    '<div><p class="eyebrow">Your shelf</p><h2 class="sec">Saved</h2></div>'+
    '<div class="groups">'+
      (favs.length? panel("Saved pages",'<ul class="rows">'+favs.map(i=>rowHTML(i,{full:true,crumb:true})).join("")+'</ul>',favs.length)
        : '<div class="empty"><strong>No saved pages yet</strong>Tap the star on any procedure to keep it here, like a bookmark in the shop manual.</div>')+
      (noted.length? panel("Pages with your notes",'<ul class="rows">'+noted.map(i=>rowHTML(i,{full:true,extra:(S.notes[i.key]||"").trim().split("\n")[0].slice(0,70)})).join("")+'</ul>',noted.length)
        : '<div class="empty"><strong>No notes yet</strong>At the bottom of every page you can jot torque values, part numbers or what you found on your car.</div>')+
      (rec.length? panel("Recently read",'<ul class="rows">'+rec.map(r=>rowHTML(r.it,{full:true,extra:ago(r.at)})).join("")+'</ul><div style="padding:8px 14px;border-top:1px solid var(--line)"><button class="btn small" type="button" id="clearRecent">Clear history</button></div>',rec.length)
        : '<div class="empty"><strong>Nothing read yet</strong>Pages you open will show up here so you can get back to them fast.</div>')+
    '</div>'+
  '</section>';
}
function viewProject(){
  const T=S.tasks, done=T.filter(t=>t.done).length, pct=T.length?Math.round(done/T.length*100):0;
  const open=T.filter(t=>!t.done), closed=T.filter(t=>t.done);
  const taskRow=t=>{const it=t.k&&itemFor(t.k);return '<li class="task'+(t.done?' done':'')+'">'+
    '<button class="check" type="button" role="checkbox" aria-checked="'+!!t.done+'" data-toggle="'+esc(t.id)+'" aria-label="Mark done"><span></span></button>'+
    '<div class="body">'+(it?'<button class="t tlink" type="button" data-open="'+esc(it.key)+'">'+esc(t.text)+'</button>':'<span class="t">'+esc(t.text)+'</span>')+(it?'<button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span>'+(it.code?'<span class="code">'+esc(it.code)+'</span> ':'')+esc(fullTitle(it))+'</span></button>':'')+(t.done&&t.doneAt?'<span style="font-size:12px;color:var(--muted)">Done '+esc(new Date(t.doneAt).toLocaleDateString())+'</span>':'')+
    '<span class="chiprow">'+costChip(t)+(t.k&&PAGES[t.k]?'<button class="costchip" type="button" data-tparts="'+esc(t.k)+'">'+ICON.cart+'Parts</button>':'')+'</span>'+((phCounts.get("t:"+t.id)||openTaskPh.has(t.id))?stripHTML("t:"+t.id):'')+'</div>'+
    '<button class="iconbtn'+(phCounts.get("t:"+t.id)?' on':'')+'" type="button" data-tph="'+esc(t.id)+'" aria-label="Photos for this job">'+ICON.cam+'</button>'+
    '<button class="iconbtn" type="button" data-del="'+esc(t.id)+'" aria-label="Delete job">'+ICON.x+'</button></li>'};
  const jm=jobMoney(), nextAch=ACH.find(a=>!S.ach[a.amt]);
  const starterLeft=STARTER.filter(([txt])=>!T.some(t=>t.text===txt));
  return '<section class="view">'+
    '<div class="vhead"><div><p class="eyebrow">Restoration</p><h2 class="sec">Project</h2></div>'+arrangeBtn()+'</div>'+
    cells("project",[["progress","Progress and money",'<div class="progress"><div class="nums"><span class="big">'+done+'<span style="color:var(--muted);font-size:22px"> / '+T.length+'</span></span><span id="syncwrap"></span></div><div class="bar" aria-hidden="true"><i style="width:'+pct+'%"></i></div><span style="font-size:13px;color:var(--muted)">'+(T.length?pct+'% of jobs done':'Add the jobs you plan to do on the car')+'</span>'+
      '<div class="money"><div><span class="lbl">Spent on finished jobs</span><span class="amt">'+money(jm.spent)+'</span></div><div><span class="lbl">Still to spend (estimates)</span><span class="amt muted">'+money(jm.pending)+'</span></div><div><span class="lbl">Project total</span><span class="amt muted">'+money(jm.spent+jm.pending)+'</span></div></div>'+
      (nextAch?'<span class="fine">Next achievement at '+money(nextAch.amt)+': '+money(nextAch.amt-jm.spent)+' to go. Tap “Add cost” on a job to track what it cost.</span>':'<span class="fine">Every achievement unlocked. The car is now officially a lifestyle.</span>')+
    '</div>'],["todo","To do",'<form class="addrow" id="addTask"><input id="taskText" type="text" placeholder="Add a job, e.g. Replace hatch seal" aria-label="New job" maxlength="200"><button class="btn primary" type="submit">'+ICON.plus+'Add</button></form>'+'<div class="panel"><h3>To do<small>'+open.length+'</small></h3>'+(open.length?'<ul class="rows">'+open.map(taskRow).join("")+'</ul>':'<p style="margin:0;padding:14px;color:var(--muted)">'+(T.length?'All jobs done. Nice work.':'No jobs yet.')+'</p>')+'</div>'],["plan","Restoration plan",planCard()],["suggested","Suggested jobs",suggestPanel()],["done","Done",(closed.length?'<div class="panel"><h3>Done<small>'+closed.length+'</small></h3><ul class="rows">'+closed.map(taskRow).join("")+'</ul></div>':'')],["tools","Tools for to-do jobs",projectToolsPanel()],["ach","Achievements",achPanel()],["report","Build report",reportPanel()],["starter","Common 944 jobs",(starterLeft.length?'<div class="panel"><h3>Common 944 jobs<small>'+starterLeft.length+'</small></h3><p style="margin:0;padding:10px 14px;color:var(--muted);font-size:13.5px;border-bottom:1px solid var(--line)">Typical items on an 8-valve 944 restoration, each linked to its procedure. Add the ones you need.</p><ul class="rows">'+starterLeft.map(([txt,k])=>{const it=itemFor(k);return '<li class="row"><button class="main" type="button" data-open="'+esc(k)+'"><span class="t">'+esc(txt)+'</span><span class="s"><span class="code">'+esc(it.code)+'</span><span>'+esc(it.title)+'</span></span></button><button class="btn small" type="button" data-starter="'+esc(txt)+'">'+ICON.plus+'Add</button></li>'}).join("")+'</ul><div style="padding:10px 14px;border-top:1px solid var(--line)"><button class="btn small" type="button" id="addAllStarter">Add all '+starterLeft.length+'</button></div></div>':'')]])+
    '<details class="help"><summary>Install on your phone or tablet</summary><div>'+
      '<p><strong>iPhone or iPad:</strong> open the app in Safari, tap Share, then <em>Add to Home Screen</em>.</p>'+
      '<p><strong>Android:</strong> open the app in Chrome, tap the ⋮ menu, then <em>Install app</em> or <em>Add to Home screen</em>.</p>'+
      '<p>Once installed from its web address, the whole manual, with every photo and diagram, is stored on the device and works with no signal. Your saved pages, notes and job list stay on that device.</p>'+
    '</div></details>'+
    creditLine()+
  '</section>';
}
function syncEl(){
  const span=document.createElement("span"); span.id="syncline";
  const m={ok:["ok","Synced to your Claude account"],connecting:["","Connecting…"],warn:["warn","Can't reach your account; saved on this device"+(syncErr?" ("+syncErr+")":"")],device:["ok","Saved on this device"],local:["","Saved on this device"]}[sync]||["","Saved on this device"];
  span.className="sync "+m[0]; span.innerHTML="<i></i>"; span.appendChild(document.createTextNode(m[1]));
  return span;
}
function snippet(text,terms){
  const low=text.toLowerCase(); let i=-1;
  for(const t of terms){ i=low.indexOf(t); if(i>=0) break; }
  if(i<0) return "";
  const a=Math.max(0,i-60), b=Math.min(text.length,i+110);
  return (a>0?"…":"")+hl(text.slice(a,b),terms)+(b<text.length?"…":"");
}
function viewSearch(q){
  const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
  const seen=new Set(), res=[];
  const SKIP=new Set(["shop-manual/repair-procedure-index4.htm","shop-manual/under_construction.htm"]);
  const consider=(it)=>{
    if(seen.has(it.key)||SKIP.has(it.key)) return;
    const pg=PAGES[it.key]; const text=pg?pg.text:"";
    const head=(it.title+" "+(it.group||"")+" "+it.catName+" "+it.code+" "+(pg?pg.h1:"")).toLowerCase();
    const notes=(S.notes[it.key]||"").toLowerCase(), body=text.toLowerCase();
    if(!terms.every(t=>head.includes(t)||body.includes(t)||notes.includes(t))) return;
    if(S.car.fitOnly&&!fits(it).ok) return;
    seen.add(it.key);
    let score=0;
    terms.forEach(t=>{ if(it.title.toLowerCase().includes(t)) score+=6; if(head.includes(t)) score+=3; if(it.code.toLowerCase()===t) score+=10; if(notes.includes(t)) score+=4; let n=0,p=0; while((p=body.indexOf(t,p))>=0&&n<20){n++;p+=t.length} score+=Math.min(n,20)*.3; });
    if(isFav(it.key)) score+=1; if(!fits(it).ok) score-=3;
    const inHead=terms.every(t=>head.includes(t));
    res.push({it,score,snip:inHead?"":snippet(text,terms)||(notes?"Your note: "+hl((S.notes[it.key]||"").slice(0,120),terms):"")});
  };
  ITEMS.forEach(consider);
  Object.keys(PAGES).forEach(k=>consider(itemFor(k)));
  res.sort((a,b)=>b.score-a.score);
  const lbHit=lbSearchHit(q); if(lbHit&&!res.length) return '<section class="view">'+lbHit+'</section>';
  return '<section class="view">'+lbHit+'<div><p class="eyebrow">Search</p><h2 class="sec">'+res.length+' result'+(res.length===1?'':'s')+'</h2></div>'+
    (res.length?'<div class="panel"><ul class="rows">'+res.slice(0,80).map(r=>rowHTML(r.it,{crumb:true,hl:terms,snip:r.snip})).join("")+'</ul></div>'
      :'<div class="empty"><strong>Nothing matches “'+esc(q)+'”</strong>Try a part name like “water pump”, a section code like “eng-05”, or a word from one of your notes.</div>')+
  '</section>';
}
function viewReader(key,anchor){
  const pg=PAGES[key], it=itemFor(key);
  if(!pg) return '<section class="reader"><div class="rbar"><button class="back" type="button" data-back>'+ICON.back+'Back</button></div><div class="empty"><strong>'+esc(it.title)+' isn\'t in the offline copy</strong>'+(it.wip?'Clark\'s Garage lists this page but it was never written.':'Open it on the live site instead.')+'</div><a class="btn" href="'+esc(LIVE+key)+'" target="_blank" rel="noopener">'+ICON.ext+'Open on clarks-garage.com</a></section>';
  const f=fits(it), inTasks=S.tasks.some(t=>t.k===key), last=S.recent.find(r=>r.k===key);
  return '<section class="reader">'+
    '<div class="rbar"><button class="back" type="button" data-back>'+ICON.back+'Back</button></div>'+
    '<nav class="crumb" aria-label="Where this page is">'+(it.code?'<span class="code">'+esc(it.code)+'</span>':'')+crumbLinks(it)+'</nav>'+
    '<h2 class="title">'+esc(cleanTitle(pg.h1||pg.t).replace(/^[A-Z]+-\d+,\s*/,""))+'</h2>'+
    (f.ok?'':'<div class="fit no">Probably not for your '+esc(carLabel())+'. '+esc(f.why)+'</div>')+
    '<div class="actions">'+
      '<button class="btn small'+(isFav(key)?' on':'')+'" type="button" data-fav="'+esc(key)+'" aria-pressed="'+isFav(key)+'">'+ICON.star+(isFav(key)?'Saved':'Save')+'</button>'+
      '<button class="btn small" type="button" id="toProject"'+(inTasks?' disabled':'')+'>'+ICON.plus+(inTasks?'In project':'Add to project')+'</button>'+
      '<button class="btn small" type="button" id="toNotes">'+ICON.note+'My notes'+((S.notes[key]||"").trim()?' •':'')+'</button>'+
      '<button class="btn small" type="button" id="toWork">'+ICON.cam+'Work progress'+(wpCount(key)?' ('+wpCount(key)+')':'')+'</button>'+
      '<button class="btn small" type="button" data-lbjob="'+esc(key)+'" title="Label for the whole job">'+ICON_TAG+'Label</button>'+
      '<button class="btn small" type="button" id="toParts">'+ICON.cart+'Add part'+(S.parts.some(p=>p.k===key)?' ('+S.parts.filter(p=>p.k===key).length+')':'')+'</button>'+
    '</div>'+
    toolsBox(key)+'<article class="doc" id="doc">'+pg.html+'</article>'+
    '<div class="notes" id="notesBox"><label class="lbl" for="noteText">My notes <span class="saved" id="noteSaved"></span></label>'+
    '<textarea id="noteText" placeholder="Torque specs, part numbers, what you found on your car…"></textarea>'+'</div>'+wpSection(key)+
    '<p class="src">From <a href="'+esc(LIVE+key)+'" target="_blank" rel="noopener">clarks-garage.com/'+esc(key)+'</a>. © Clark Fletcher / Clark\'s Garage, used with permission.'+(last?' You last opened this '+esc(ago(last.at))+'.':'')+'</p>'+
  '</section>';
}

/* ---------- Your own photos (kept on this device in IndexedDB) ---------- */
let phDB=null; const phCounts=new Map(); let phURLs=[];
function idb(){
  if(phDB) return phDB;
  phDB=new Promise((res,rej)=>{ try{ const r=indexedDB.open("cg944-photos",1);
    r.onupgradeneeded=()=>{ const st=r.result.createObjectStore("photos",{keyPath:"id"}); st.createIndex("owner","owner"); };
    r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }catch(e){ rej(e); } });
  return phDB;
}
function idbReq(mode,fn){ return idb().then(d=>new Promise((res,rej)=>{ const t=d.transaction("photos",mode); const r=fn(t.objectStore("photos")); let out; if(r) r.onsuccess=()=>{out=r.result}; t.oncomplete=()=>res(out); t.onerror=()=>rej(t.error); t.onabort=()=>rej(t.error); })); }
const phList=owner=>idbReq("readonly",st=>st.index("owner").getAll(owner)).then(a=>(a||[]).sort((x,y)=>x.at-y.at));
const phAll=()=>idbReq("readonly",st=>st.getAll()).then(a=>a||[]);
const phPut=rec=>idbReq("readwrite",st=>st.put(rec)).then(()=>{ phCounts.set(rec.owner,(phCounts.get(rec.owner)||0)+1); });
const phDel=rec=>idbReq("readwrite",st=>st.delete(rec.id)).then(()=>{ phCounts.set(rec.owner,Math.max(0,(phCounts.get(rec.owner)||1)-1)); });
function phLoadCounts(){
  return idb().then(d=>new Promise(res=>{ phCounts.clear(); const t=d.transaction("photos"); const c=t.objectStore("photos").index("owner").openKeyCursor();
    c.onsuccess=()=>{ const cur=c.result; if(cur){ phCounts.set(cur.key,(phCounts.get(cur.key)||0)+1); cur.continue(); } };
    t.oncomplete=()=>res(); t.onerror=()=>res(); })).catch(()=>{});
}
function shrinkPhoto(file,max,q){ max=max||1600; q=q||0.82; // longest side 1600 px, JPEG: a phone photo drops from ~4 MB to ~300 KB
  return new Promise((res,rej)=>{ const url=URL.createObjectURL(file); const im=new Image();
    im.onload=()=>{ const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)); const c=document.createElement("canvas");
      c.width=Math.round(im.naturalWidth*s); c.height=Math.round(im.naturalHeight*s); c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      URL.revokeObjectURL(url); c.toBlob(b=>b?res(b):rej(new Error("encode")),"image/jpeg",q); };
    im.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error("decode")); }; im.src=url; });
}
function stripHTML(owner,title){
  return '<div class="pstrip" data-owner="'+esc(owner)+'">'+(title?'<div class="lbl">'+esc(title)+'</div>':'')+
    '<div class="thumbs"></div>'+
    (IS_TV?'':'<label class="btn small addph">'+ICON.cam+'Add photo<input type="file" accept="image/*" multiple hidden data-addph="'+esc(owner)+'"></label>')+
  '</div>';
}
function fillStrips(){
  phURLs.forEach(u=>URL.revokeObjectURL(u)); phURLs=[];
  document.querySelectorAll(".pstrip").forEach(el=>{
    const owner=el.dataset.owner, box=el.querySelector(".thumbs");
    phList(owner).then(list=>{
      box.innerHTML=""; el.classList.toggle("has",list.length>0);
      list.forEach(rec=>{ const u=URL.createObjectURL(rec.blob); phURLs.push(u);
        const f=document.createElement("figure");
        const b=document.createElement("button"); b.type="button"; b.className="th"; b.setAttribute("aria-label","Open your photo");
        const im=document.createElement("img"); im.src=u; im.alt=""; b.appendChild(im); b.onclick=()=>zoom(u,"Your photo",rec.note||"");
        const x=document.createElement("button"); x.type="button"; x.className="thx"; x.setAttribute("aria-label","Delete photo"); x.innerHTML=ICON.x;
        x.onclick=()=>{ phDel(rec).then(()=>{ fillStrips(); toast("Photo deleted",()=>{ phPut(rec).then(fillStrips); }); }); };
        const nb=document.createElement("button"); nb.type="button"; nb.className="thn"+(rec.note?" has":""); nb.setAttribute("aria-label",rec.note?"Edit note: "+rec.note:"Add a note to this photo");
        nb.innerHTML=rec.note?'<span></span>':ICON.note+'<span>Note</span>'; if(rec.note) nb.querySelector("span").textContent=rec.note;
        nb.onclick=()=>openPhotoNote(rec,u);
        f.appendChild(b); f.appendChild(x); f.appendChild(nb); box.appendChild(f); });
    }).catch(()=>{ box.innerHTML='<p class="fine">Photos can\'t be stored in this browser.</p>'; });
  });
}
function openPhotoNote(rec,url){
  const o=document.createElement("div"); o.className="sheet"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Photo note");
  o.innerHTML='<div class="card"><div class="shead"><div><p class="eyebrow">Photo note</p><h3>What does this photo show?</h3></div><button class="iconbtn" type="button" data-sclose aria-label="Close">'+ICON.x+'</button></div>'+
    '<img class="pnimg" alt="">'+
    '<textarea id="pnText" maxlength="500" placeholder="e.g. Old water pump weeping at the weep hole. Torqued the new one to 10 Nm."></textarea>'+
    '<div class="row-actions sfoot"><button class="btn primary" type="button" id="pnSave">Save note</button>'+(rec.note?'<button class="btn" type="button" id="pnClear">Remove note</button>':'')+'<button class="btn" type="button" data-sclose>Cancel</button></div></div>';
  o.querySelector(".pnimg").src=url; o.querySelector("#pnText").value=rec.note||"";
  document.body.appendChild(o); const prevOv=document.body.style.overflow; document.body.style.overflow="hidden";
  const close=()=>{ o.remove(); document.body.style.overflow=prevOv; };
  const put=note=>{ if(note) rec.note=note; else delete rec.note; idbReq("readwrite",st=>st.put(rec)).then(()=>{ close(); fillStrips(); toast(note?"Note saved":"Note removed"); }).catch(()=>{ close(); toast("Couldn't save the note"); }); };
  o.addEventListener("click",e=>{ if(e.target===o||e.target.closest("[data-sclose]")) close(); });
  o.addEventListener("keydown",e=>{ if(e.key==="Escape"||(IS_TV&&e.key==="Backspace"&&e.target.tagName!=="TEXTAREA")){ e.preventDefault(); close(); } });
  o.querySelector("#pnSave").onclick=()=>put(o.querySelector("#pnText").value.trim().slice(0,500));
  const cl=o.querySelector("#pnClear"); if(cl) cl.onclick=()=>put("");
  setTimeout(()=>o.querySelector("#pnText").focus({preventScroll:true}),60);
}
async function addPhotos(owner,files){
  let n=0;
  for(const file of files){ try{ const blob=await shrinkPhoto(file); await phPut({id:uidMake(),owner,at:Date.now(),blob}); n++; }catch(e){} }
  fillStrips(); toast(n?(n===1?"Photo added":n+" photos added"):"That photo couldn't be read");
}

/* ---------- Torque spec finder (built from every page's text) ---------- */
const TQRE=/(\d+(?:[.,]\d+)?(?:\s*(?:-|–|to)\s*\d+(?:[.,]\d+)?)?)\s*(?:Nm|N\.m|N-m|ft[.\- ]*lbs?\.?|lb[.\- ]*ft\.?|foot[\- ]pounds?|in[.\- ]*lbs?\.?|inch[\- ]pounds?|kgm)(?![a-z])/i;
const TQRE_G=new RegExp(TQRE.source,"gi");
let TQ=null, tqQuery=""; const tqOpen=new Set();
document.addEventListener("toggle",e=>{ const d=e.target; if(d.dataset&&d.dataset.tqk&&!tqQuery){ if(d.open) tqOpen.add(d.dataset.tqk); else tqOpen.delete(d.dataset.tqk); } },true);
function ownText(el){ const c=el.cloneNode(true); c.querySelectorAll("ol,ul,table,p,li").forEach(n=>{ if(n!==c) n.remove(); }); return c.textContent.replace(/\s+/g," ").trim(); }
function trimToMatch(t){
  if(t.length<=240) return t;
  const parts=t.match(/[^.!?]+(?:[.!?]+|$)/g)||[t], keep=parts.filter(p=>TQRE.test(p));
  const s=(keep.length?keep:parts).join(" ");
  return s.length>260? s.slice(0,257)+"…" : s;
}
function buildTorque(){
  TQ=[]; const dp=new DOMParser();
  Object.keys(PAGES).forEach(k=>{
    const pg=PAGES[k]; if(!TQRE.test(pg.text)) return;
    const root=dp.parseFromString('<div id="r">'+pg.html+'</div>',"text/html").getElementById("r");
    const it=itemFor(k), seen=new Set();
    const push=(text,find)=>{ text=trimToMatch(text); if(!text||seen.has(text)) return; seen.add(text); TQ.push({k,title:cleanTitle(pg.h1||pg.t).replace(/^[A-Z]+-\d+,\s*/,""),code:it.code,text,find}); };
    root.querySelectorAll("table").forEach(tb=>{ let lead="";
      tb.querySelectorAll("tr").forEach(tr=>{ const cells=[...tr.children].map(td=>td.textContent.replace(/\s+/g," ").trim());
        if(cells[0]&&cells[0]!=="-") lead=cells[0]; else if(lead) cells[0]=lead;
        const t=cells.filter(x=>x&&x!=="-").join(" · "); if(TQRE.test(t)) push(t,cells.filter(x=>x&&x!=="-").pop()); }); });
    root.querySelectorAll("li,p,dd,h3,h4").forEach(el=>{ if(el.closest("table")) return; const t=ownText(el); if(TQRE.test(t)) push(t,t.slice(0,40)); });
    const loose=[...root.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join(" ").replace(/\s+/g," ").trim();
    if(TQRE.test(loose)) push(loose,null);
  });
  const rank=e=>(e.code&&e.code!=="WIP"?"0"+e.code.replace(/\d+/,d=>d.padStart(3,"0")):"1"+e.title);
  TQ.sort((x,y)=>rank(x).localeCompare(rank(y)));
}
function viewTorque(){
  if(!TQ) buildTorque();
  const terms=tqQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const list=TQ.filter(e=>terms.every(t=>(e.text+" "+e.title+" "+e.code).toLowerCase().includes(t)) && (!S.car.fitOnly||fits(itemFor(e.k)).ok));
  const groups=new Map(); list.forEach(e=>{ if(!groups.has(e.k)) groups.set(e.k,[]); groups.get(e.k).push(e); });
  const mark=t=>{ let h=hl(t,terms); return h.replace(TQRE_G,m=>'<b class="tqv">'+m+'</b>'); };
  return '<p class="lede">Every torque value in the manual, '+TQ.length+' in all, grouped by procedure. Tap a procedure to see its values, then tap a value to open the page at that spot. Always check the procedure for the tightening sequence.</p>'+
    '<div class="search inline"><input id="tqq" type="search" placeholder="Filter, e.g. head, caliper, flywheel" value="'+esc(tqQuery)+'" aria-label="Filter torque specs" autocomplete="off"></div>'+
    (list.length?'<div class="groups">'+[...groups].map(([k,es])=>{ const it=itemFor(k), f=fits(it);
      return '<details class="panel tqp'+(f.ok?'':' dim')+'"'+(terms.length||tqOpen.has(k)?' open':'')+' data-tqk="'+esc(k)+'"><summary><span>'+(es[0].code?'<span class="code">'+esc(es[0].code)+'</span> ':'')+esc(es[0].title)+'</span><small>'+es.length+' spec'+(es.length===1?'':'s')+'</small></summary><ul class="rows">'+
        es.map(e=>'<li class="row"><button class="main tq" type="button" data-tq="'+TQ.indexOf(e)+'"><span class="t">'+mark(e.text)+'</span></button></li>').join("")+'</ul></details>'; }).join("")+'</div>'
      :'<div class="empty"><strong>No torque specs match “'+esc(tqQuery)+'”</strong>Try a part name, like “rod”, “axle” or “wheel”.</div>');
}
let pendingFind=null;
function findInDoc(s){
  if(!s) return; const want=s.replace(/\s+/g," ").trim().slice(0,40).toLowerCase();
  const el=[...document.querySelectorAll("#doc td,#doc li,#doc p,#doc dd")].find(n=>ownText(n).toLowerCase().includes(want));
  if(!el) return;
  const y=el.getBoundingClientRect().top+window.scrollY-window.innerHeight/3; window.scrollTo({top:Math.max(0,y)});
  el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),2600);
}

/* ---------- Step checkboxes in procedures ---------- */
function wireSteps(key){
  const lis=[...document.querySelectorAll("#doc ol > li")]; if(!lis.length) return;
  const done=new Set(S.steps[key]||[]);
  lis.forEach((li,i)=>{ li.classList.add("step"); li.classList.toggle("done",done.has(i));
    const b=document.createElement("button"); b.type="button"; b.className="stepck"; b.dataset.step=i; b.setAttribute("role","checkbox"); b.setAttribute("aria-checked",done.has(i)); b.setAttribute("aria-label","Step done"); b.innerHTML="<span></span>";
    li.insertBefore(b,li.firstChild); });
  const bar=document.createElement("div"); bar.className="stepbar"; bar.id="stepbar"; $("#doc").before(bar);
  const nb=document.createElement("div"); nb.className="nextbar"; nb.innerHTML='<button class="btn primary" type="button" id="nextStep"></button>'; $("#doc").after(nb);
  stepBar(key,lis.length);
  lbWireSteps(key);
}
function stepBar(key,total){
  const n=(S.steps[key]||[]).length, bar=$("#stepbar"); if(!bar) return;
  const done=new Set(S.steps[key]||[]), lis=[...document.querySelectorAll("#doc ol > li")], cur=lis.findIndex((li,i)=>!done.has(i));
  lis.forEach((li,i)=>li.classList.toggle("current",i===cur&&n>0));
  const nx=$("#nextStep"); if(nx){ nx.disabled=cur<0; nx.innerHTML=cur<0?(S.tasks.some(x=>x.k===key&&x.done)?'Job done':'All steps done'):'<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>'+(n?'Done, next step':'Done with step 1'); }
  bar.innerHTML='<span class="sprog"><i style="width:'+(total?Math.round(n/total*100):0)+'%"></i></span><span><b>'+n+'</b> of '+total+' steps ticked off</span>'+(n?'<button class="btn small" type="button" id="clearSteps">Start over</button>':'<span class="fine">Tap the box beside a step as you finish it.</span>');
}
function toggleStep(key,i,btn){
  const arr=new Set(S.steps[key]||[]); if(arr.has(i)) arr.delete(i); else arr.add(i);
  if(arr.size) S.steps[key]=[...arr].sort((a,b)=>a-b); else delete S.steps[key]; save("steps");
  btn.setAttribute("aria-checked",arr.has(i)); btn.parentNode.classList.toggle("done",arr.has(i));
  stepBar(key,document.querySelectorAll("#doc ol > li").length); syncJobDone(key); bagStep(key,i,arr.has(i));
}
/* every step ticked = the matching Project job is done; unticking one reopens a job that was closed this way */
function syncJobDone(key){
  const total=document.querySelectorAll("#doc ol > li").length, all=total>0&&(S.steps[key]||[]).length>=total;
  const t=S.tasks.find(x=>x.k===key&&(all?!x.done:x.done&&x.autoDone));
  if(!t){ if(all&&!S.tasks.some(x=>x.k===key)) toast("All steps done. Add this job to your project to keep a record of it."); return; }
  t.done=all; t.doneAt=all?Date.now():null; if(all) t.autoDone=true; else delete t.autoDone; save("tasks");
  toast(all?"Job marked done in your project":"Job reopened in your project");
  stepBar(key,total);
}

/* ---------- Parts and shopping list ---------- */
let pendingPartPage=null; const openTaskPh=new Set();
const money=n=>"$"+(Math.round(n*100)/100).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
function viewParts(){
  const P=S.parts, cost=p=>(+p.price||0)*(+p.qty||1);
  const total=P.reduce((a,p)=>a+cost(p),0), spent=P.filter(p=>p.bought).reduce((a,p)=>a+cost(p),0);
  const pit=pendingPartPage&&itemFor(pendingPartPage);
  const row=p=>{ const it=p.k&&itemFor(p.k); return '<li class="task'+(p.bought?' done':'')+'">'+
    '<button class="check" type="button" role="checkbox" aria-checked="'+!!p.bought+'" data-pbought="'+esc(p.id)+'" aria-label="Bought"><span></span></button>'+
    '<div class="body"><span class="t">'+esc(p.name)+'</span><span class="s">'+(p.pn?'<span class="code">'+esc(p.pn)+'</span>':'')+
      (editPrice===p.id?'</span><form class="costedit" data-priceform="'+esc(p.id)+'"><span>$</span><input type="number" inputmode="decimal" min="0" step="0.01" value="'+(p.price!==""&&p.price!=null?esc(p.price):"")+'" placeholder="Price each" aria-label="Price each"><span>×</span><input class="qty" type="number" inputmode="numeric" min="1" step="1" value="'+esc(p.qty||1)+'" aria-label="Quantity"><button class="btn small primary" type="submit">Save</button></form>':
      '<button class="costchip'+(p.price!==""&&p.price!=null?' has':'')+'" type="button" data-pprice="'+esc(p.id)+'">'+(+p.qty>1?esc(p.qty)+' × ':'')+(p.price!==""&&p.price!=null?money(+p.price):'+ Add price')+(+p.qty>1&&p.price?' = '+money(cost(p)):'')+'</button></span>')+
      (p.src?'<span class="fine">'+(p.url&&/^https:\/\//.test(p.url)?'<a class="ext" href="'+esc(p.url)+'" target="_blank" rel="noopener">'+esc(p.src)+'</a>':esc(p.src))+'</span>':'')+
      (it?'<button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span>'+(it.code?'<span class="code">'+esc(it.code)+'</span> ':'')+esc(fullTitle(it))+'</span></button>':'')+'</div>'+
    '<button class="iconbtn" type="button" data-pdel="'+esc(p.id)+'" aria-label="Delete part">'+ICON.x+'</button></li>'; };
  const need=P.filter(p=>!p.bought), got=P.filter(p=>p.bought);
  return cells("parts",[["summary","Totals",'<div class="progress"><div class="nums"><span class="big">'+money(total)+'</span><span class="fine">'+P.length+' part'+(P.length===1?'':'s')+'</span></div>'+
      '<div class="bar" aria-hidden="true"><i style="width:'+(total?Math.round(spent/total*100):0)+'%"></i></div>'+
      '<span class="fine">'+money(spent)+' bought · '+money(total-spent)+' still to buy</span></div>'],["add","Add a part",'<form class="panel pform" id="addPart"><h3>Add a part</h3><div class="form">'+
      '<label class="wide">Part<input id="pName" type="text" maxlength="120" placeholder="e.g. Water pump" required></label>'+
      '<label>Part number<input id="pPn" type="text" maxlength="40" placeholder="944 106 017 00" autocomplete="off" spellcheck="false"></label>'+
      '<label>Price each<input id="pPrice" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00"></label>'+
      '<label>Quantity<input id="pQty" type="number" inputmode="numeric" min="1" step="1" value="1"></label>'+
      (pit?'<div class="wide forchip">For <button class="linkchip" type="button" data-open="'+esc(pit.key)+'">'+ICON.link+'<span>'+esc(fullTitle(pit))+'</span></button> <button class="btn small" type="button" id="pUnlink">Not for this page</button></div>':'')+
      '<button class="btn primary wide" type="submit">'+ICON.plus+'Add to list</button></div></form>'],["need","To buy",'<div class="panel"><h3>To buy<small>'+need.length+'</small></h3>'+(need.length?'<ul class="rows">'+need.map(row).join("")+'</ul>':'<p class="pad fine">'+(P.length?'Everything is bought.':'Nothing on the list yet. Add parts here, or use “Add part” on any page of the manual.')+'</p>')+'</div>'],["got","Bought",(got.length?'<div class="panel"><h3>Bought<small>'+got.length+'</small></h3><ul class="rows">'+got.map(row).join("")+'</ul></div>':'')]]);
}

/* ---------- Service log and reminders ---------- */
const SVC=[ // intervals from Clark's Maintenance Schedule (MAINT-01) and Timing Belt page (ENG-04)
 {id:"oil",name:"Engine oil and filter",mi:5000,mo:12,k:"shop-manual/eng-17.htm"},
 {id:"beltchk",name:"Check and retension timing and balance belts",mi:15000,mo:24,k:"shop-manual/eng-10.htm"},
 {id:"belts",name:"Replace timing and balance shaft belts",mi:45000,mo:0,k:"shop-manual/eng-05.htm"},
 {id:"wpump",name:"Water pump (every other belt change)",mi:90000,mo:0,k:"shop-manual/cool-07.htm"},
 {id:"brakefl",name:"Brake fluid",mi:0,mo:24,k:"shop-manual/brake-01.htm"},
 {id:"coolant",name:"Coolant",mi:0,mo:24,k:"shop-manual/cool-02.htm"},
 {id:"plugs",name:"Spark plugs",mi:30000,mo:24,k:"shop-manual/eng-18.htm"},
 {id:"air",name:"Air filter",mi:30000,mo:0,k:"shop-manual/af-01.htm"},
 {id:"inspect",name:"15,000-mile inspection: leaks, hoses, brakes, steering, bearings, lights",mi:15000,mo:0,k:"shop-manual/maint-01.htm"},
 {id:"accbelt",name:"Check power steering and alternator/AC belts",mi:30000,mo:0,k:"shop-manual/maint-01.htm"},
 {id:"rollers",name:"Replace belt tensioner and idler rollers (every other belt change)",mi:90000,mo:0,k:"shop-manual/eng-05.htm"},
 {id:"stud",name:"Replace timing belt tensioner stud (pre-1987 cars)",mi:45000,mo:0,k:"tensioner.htm",pre87:true},
 {id:"trans",name:"Manual transmission oil",mi:60000,mo:0,k:"shop-manual/trans-06.htm"}
];
const svcFor=()=>SVC.filter(s=>!s.pre87||S.car.year<1987);
const svcInt=s=>Object.assign({mi:s.mi,mo:s.mo},S.maint[s.id]||{});
let logPrefill=null;
const today=()=>{ const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const fmtDate=s=>{ try{ return new Date(s+"T12:00:00").toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}); }catch(e){ return s; } };
const num=n=>Math.round(n).toLocaleString();
function svcStatus(s){
  const iv=svcInt(s), done=S.log.filter(l=>(l.svc||[]).includes(s.id)).sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.miles||0)-(a.miles||0));
  const last=done[0]; if(!last) return {s,iv,last:null,state:"none",msg:"Not logged yet"};
  const odo=+S.car.miles||0, out=[]; let state="ok";
  if(iv.mi&&last.miles){ const due=+last.miles+iv.mi, left=due-odo;
    if(odo){ if(left<=0){state="over"; out.push(num(-left)+" mi overdue");} else { if(left<=Math.max(500,iv.mi*.1)) state="soon"; out.push(num(left)+" mi to go"); } }
    else out.push("due at "+num(due)+" mi"); }
  if(iv.mo&&last.date){ const d=new Date(last.date+"T12:00:00"); d.setMonth(d.getMonth()+iv.mo); const days=Math.round((d-new Date())/864e5);
    if(days<=0){ state="over"; out.push("due "+fmtDate(d.toISOString().slice(0,10))); } else { if(days<=30&&state!=="over") state="soon"; out.push("by "+fmtDate(d.toISOString().slice(0,10))); } }
  return {s,iv,last,state,msg:out.join(" · ")};
}
function dueCount(){ return svcFor().map(svcStatus).filter(x=>x.state==="over"||x.state==="soon").length; }
function viewLog(){
  const st=svcFor().map(svcStatus), pf=logPrefill||{};
  const label={over:"Overdue",soon:"Due soon",ok:"OK",none:"No record"};
  const entries=S.log.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.miles||0)-(a.miles||0));
  const spent=S.log.reduce((a,l)=>a+(+l.cost||0),0);
  return cells("log",[["rem","Reminders",'<div class="panel"><h3>Reminders</h3><div class="pad odo"><label for="odo">Odometer now</label><input id="odo" type="number" inputmode="numeric" min="0" step="1" placeholder="miles" value="'+esc(S.car.miles||"")+'"><span class="fine">mi. Updates itself when you log a job with a higher reading.</span></div>'+
      '<ul class="rows">'+st.map(x=>'<li class="row svc '+x.state+'"><div class="main static"><span class="t">'+esc(x.s.name)+'</span><span class="s"><span class="badge st">'+label[x.state]+'</span><span>'+esc(x.msg)+'</span>'+
        (x.last?'<span>Last: '+esc(fmtDate(x.last.date))+(x.last.miles?' at '+num(x.last.miles)+' mi':'')+'</span>':'')+'<span>Every '+[x.iv.mi?num(x.iv.mi)+' mi':'',x.iv.mo?(x.iv.mo%12?x.iv.mo+' months':(x.iv.mo/12)+(x.iv.mo===12?' year':' years')):''].filter(Boolean).join(' or ')+'</span></span></div>'+
        '<button class="btn small" type="button" data-logsvc="'+x.s.id+'">'+ICON.plus+'Log</button></li>').join("")+'</ul>'+
      '<details class="help inpanel"><summary>Change intervals</summary><div class="ivs">'+svcFor().map(s=>{const iv=svcInt(s);return '<div class="iv"><span>'+esc(s.name)+'</span><label>mi<input type="number" min="0" step="500" data-ivmi="'+s.id+'" value="'+(iv.mi||"")+'" placeholder="–"></label><label>months<input type="number" min="0" step="1" data-ivmo="'+s.id+'" value="'+(iv.mo||"")+'" placeholder="–"></label></div>'}).join("")+
        '<p class="fine">Defaults come from Clark\'s <button class="linkchip" type="button" data-open="shop-manual/maint-01.htm">Maintenance Schedule</button>, using his 5,000-mile oil change advice. <button class="linkchip" type="button" id="ivReset">Reset to defaults</button></p></div></details></div>'],["add","Log work",'<form class="panel pform" id="addLog"><h3>Log work</h3><div class="form">'+
      '<label>Date<input id="lDate" type="date" value="'+esc(pf.date||today())+'" required></label>'+
      '<label>Odometer<input id="lMiles" type="number" inputmode="numeric" min="0" step="1" placeholder="miles" value="'+esc(pf.miles||S.car.miles||"")+'"></label>'+
      '<label class="wide">What you did<input id="lWhat" type="text" maxlength="200" placeholder="e.g. Oil and filter, Mobil 1 15W-50" value="'+esc(pf.what||"")+'" required></label>'+
      '<label>Cost<input id="lCost" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00"></label>'+
      '<div class="wide"><span class="fine">Counts as</span><div class="svcpick">'+svcFor().map(s=>'<label class="tick"><input type="checkbox" value="'+s.id+'"'+((pf.svc||[]).includes(s.id)?' checked':'')+'>'+esc(s.name)+'</label>').join("")+'</div></div>'+
      '<button class="btn primary wide" type="submit">'+ICON.plus+'Add to log</button></div></form>'],["hist","History",'<div class="panel"><h3>History<small>'+entries.length+(spent?' · '+money(spent):'')+'</small></h3>'+(entries.length?'<ul class="rows">'+entries.map(l=>'<li class="task"><div class="body" style="padding-left:10px"><span class="t">'+esc(l.what)+'</span><span class="s"><span class="code">'+esc(fmtDate(l.date))+'</span>'+(l.miles?'<span>'+num(l.miles)+' mi</span>':'')+(l.cost?'<span>'+money(+l.cost)+'</span>':'')+'</span></div><button class="iconbtn" type="button" data-ldel="'+esc(l.id)+'" aria-label="Delete entry">'+ICON.x+'</button></li>').join("")+'</ul>':'<p class="pad fine">No work logged yet.</p>')+'</div>']]);
}

/* ---------- Export and backup ---------- */
const DATA_KEYS=["favs","recent","notes","tasks","car","parts","log","steps","maint","ach","fuel","fleet","labels","bags"];
let bkPhotos=true;
function viewBackup(){
  let n=0; phCounts.forEach(v=>n+=v);
  return cells("backup",[["save","Save a backup",'<div class="panel"><h3>Save a backup</h3><div class="pad col">'+
      '<p>Saves your saved pages, notes, project jobs, parts list, service and fuel logs, ticked steps and every car\'s details to one file. Keep it somewhere safe, or use it to move everything to a new phone or your tablet.</p>'+
      '<label class="tick"><input type="checkbox" id="bkPhotos"'+(bkPhotos?' checked':'')+'> Include my photos ('+n+')</label>'+
      '<div><button class="btn primary" type="button" id="bkSave">'+ICON.down+'Save backup file</button></div></div></div>'],["restore","Restore",'<div class="panel"><h3>Restore from a backup</h3><div class="pad col">'+
      '<p>Adds everything from a backup file to this device. Nothing here is deleted. Where both have a note on the same page, both are kept.</p>'+
      '<div><label class="btn" id="bkOpenLbl">'+ICON.up+'Choose backup file<input type="file" id="bkFile" accept=".json,application/json" hidden></label></div></div></div>']])+    (IN_ARTIFACT?'<p class="fine">In Claude, your data also syncs to your account. Photos stay on this device.</p>':'<p class="fine">Everything is stored on this device only. Make a backup before you uninstall the app or clear its data.</p>');
}
function b64(blob){ return new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(String(r.result).split(",")[1]||""); r.readAsDataURL(blob); }); }
async function makeBackup(){
  const data={}; DATA_KEYS.forEach(k=>data[k]=S[k]);
  const out={app:"944-shop-companion",format:1,exported:new Date().toISOString(),data,photos:[]};
  if(bkPhotos){ try{ for(const p of await phAll()) out.photos.push({id:p.id,owner:p.owner,at:p.at,note:p.note||undefined,type:p.blob.type||"image/jpeg",data:await b64(p.blob)}); }catch(e){} }
  return JSON.stringify(out);
}
async function saveBackup(){
  const name="944-shop-backup-"+today()+".json"; toast("Preparing backup…");
  const text=await makeBackup();
  if(IN_APP && window.ShopApp && window.ShopApp.saveFile){ window.ShopApp.saveFile(name,"application/json",text); return; }
  if(IN_ARTIFACT){ try{ const dl=await window.claude.use("downloads"); if(dl){ await dl.save({filename:name,data:text}); toast("Backup saved"); return; } }catch(e){ if(e&&e.code==="declined") return; toast("Couldn't save the file here"); return; } }
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"application/json"})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },2000); toast("Backup saved to Downloads");
}
window.__shopSaved=(ok)=>toast(ok?"File saved":"File not saved");
async function restoreBackup(file){
  let b; try{ b=JSON.parse(await file.text()); }catch(e){ toast("That isn't a backup file"); return; }
  if(!b||b.app!=="944-shop-companion"||!b.data){ toast("That isn't a 944 Shop Companion backup"); return; }
  const d=b.data, byId=(a,b2)=>{ const ids=new Set(a.map(x=>x.id)); return a.concat((b2||[]).filter(x=>x&&x.id&&!ids.has(x.id))); };
  if(Array.isArray(d.favs)) S.favs=[...new Set(S.favs.concat(d.favs))];
  if(Array.isArray(d.recent)){ const m=new Map(); S.recent.concat(d.recent).forEach(r=>{ if(r&&r.k&&(!m.has(r.k)||m.get(r.k).at<r.at)) m.set(r.k,r); }); S.recent=[...m.values()].sort((a,b2)=>b2.at-a.at).slice(0,40); }
  if(d.notes&&typeof d.notes==="object") Object.keys(d.notes).forEach(k=>{ const a=(S.notes[k]||"").trim(), n=String(d.notes[k]||"").trim(); if(!n||a===n||a.includes(n)) return; S.notes[k]=a?a+"\n\n— From backup —\n"+n:n; });
  ["tasks","parts","log","fuel"].forEach(k=>{ if(Array.isArray(d[k])) S[k]=byId(S[k],d[k]); });
  if(d.fleet&&d.fleet.cars&&typeof d.fleet.cars==="object") Object.keys(d.fleet.cars).forEach(id=>{ if(id!==S.car.id&&!S.fleet.cars[id]) S.fleet.cars[id]=d.fleet.cars[id]; });
  if(d.steps&&typeof d.steps==="object") Object.keys(d.steps).forEach(k=>{ S.steps[k]=[...new Set((S.steps[k]||[]).concat(d.steps[k]||[]))].sort((a,b2)=>a-b2); });
  if(d.maint&&typeof d.maint==="object") S.maint=Object.assign({},d.maint,S.maint);
  if(d.ach&&typeof d.ach==="object") S.ach=Object.assign({},d.ach,S.ach);
  if(d.bags&&typeof d.bags==="object") S.bags=Object.assign({},d.bags,S.bags);
  if(d.labels&&typeof d.labels==="object"){ const L=S.labels, B=d.labels; L.codes=Object.assign({},B.codes||{},L.codes||{}); L.pre=Object.assign({},B.pre||{},L.pre||{}); L.n=Math.max(+L.n||0,+B.n||0); }
  if(d.car&&typeof d.car==="object"){ const c=S.car; if(!c.name&&d.car.name) c.name=d.car.name; if((+d.car.miles||0)>(+c.miles||0)) c.miles=+d.car.miles; if(d.car.model) c.model=d.car.model; if(d.car.year) c.year=d.car.year; ["vin","paint","interior"].forEach(f=>{ if(!c[f]&&d.car[f]) c[f]=d.car[f]; }); ["opts","specs"].forEach(f=>{ if(Array.isArray(d.car[f])&&!(c[f]||[]).length) c[f]=d.car[f]; }); }
  DATA_KEYS.forEach(k=>save(k));
  let n=0; for(const p of (b.photos||[])){ try{ const bin=atob(p.data), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
    await idbReq("readwrite",st=>st.put(Object.assign({id:p.id,owner:p.owner,at:p.at||Date.now(),blob:new Blob([u],{type:p.type||"image/jpeg"})},p.note?{note:String(p.note).slice(0,500)}:{}))); n++; }catch(e){} }
  await phLoadCounts(); render(); toast("Backup restored"+(n?" with "+n+" photo"+(n===1?"":"s"):""));
}

/* ---------- Garage mode: bigger text, screen stays on ---------- */
let wakeLock=null;
async function keepAwake(on){
  if(window.ShopApp&&window.ShopApp.keepScreenOn){ try{ window.ShopApp.keepScreenOn(!!on); }catch(e){} }
  try{ if(on&&"wakeLock" in navigator&&document.visibilityState==="visible"){ if(!wakeLock){ wakeLock=await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release",()=>{wakeLock=null}); } }
       else if(!on&&wakeLock){ await wakeLock.release(); wakeLock=null; } }catch(e){}
}
function applyGarage(){ document.documentElement.classList.toggle("garage-mode",!!S.ui.garage); const b=$("#garageBtn"); if(b){ b.setAttribute("aria-pressed",!!S.ui.garage); } keepAwake(!!S.ui.garage); }
document.addEventListener("visibilitychange",()=>{ if(S.ui.garage&&document.visibilityState==="visible") keepAwake(true); });

/* ---------- Garage tab ---------- */
const GTABS=[["car","My car"],["torque","Torque specs"],["specs","Specs"],["fix","Troubleshoot"],["parts","Parts list"],["log","Service log"],["fuel","Fuel log"],["bags","Bags"],["backup","Backup"]];
function viewGarage(){
  const g=GTABS.some(x=>x[0]===S.ui.gtab)?S.ui.gtab:"torque", due=dueCount();
  return '<section class="view">'+
    '<div class="vhead"><div><p class="eyebrow'+(S.car.name?' carname':'')+'">'+esc(S.car.name||"Your car")+'</p><h2 class="sec">Garage</h2></div>'+(g==="torque"||g==="fix"||g==="bags"?'':arrangeBtn())+'</div>'+
    '<div class="chips" role="toolbar" aria-label="Garage tools">'+GTABS.map(([id,n])=>'<button class="chip" type="button" data-gtab="'+id+'" aria-pressed="'+(id===g)+'">'+n+(id==="log"&&due?'<span class="n dot">'+due+'</span>':id==="parts"&&S.parts.length?'<span class="n">'+S.parts.filter(p=>!p.bought).length+'</span>':id==="bags"&&Object.values(S.bags).some(b=>b.state==="off")?'<span class="n">'+Object.values(S.bags).filter(b=>b.state==="off").length+'</span>':'')+'</button>').join("")+'</div>'+
    (g==="torque"?viewTorque():g==="car"?viewMyCar():g==="specs"?viewSpecs():g==="fix"?viewFix():g==="fuel"?viewFuel():g==="parts"?viewParts():g==="log"?viewLog():g==="bags"?viewBags():viewBackup())+
    (g==="torque"||g==="fix"||g==="specs"?creditLine():'')+
  '</section>';
}
function goGarage(sub){ S.ui.gtab=sub; lsSet("ui",S.ui); current=null; backStack.length=0; $("#q").value=""; if(location.hash!=="#garage") location.hash="#garage"; else render(); window.scrollTo(0,0); }

document.addEventListener("click",e=>{
  const t=e.target.closest("[data-gtab],[data-tq],[data-pbought],[data-pdel],[data-ldel],[data-logsvc],[data-step],#nextStep,#pUnlink,#ivReset,#clearSteps,#bkSave,#garageBtn,#toParts,[data-tph]");
  if(!t) return;
  const keep=()=>{ const y=window.scrollY; render(); window.scrollTo(0,y); };
  if(t.dataset.tph){ const id=t.dataset.tph; if(openTaskPh.has(id)) openTaskPh.delete(id); else openTaskPh.add(id); keep(); return; }
  if(t.dataset.gtab){ S.ui.gtab=t.dataset.gtab; lsSet("ui",S.ui); render(); return; }
  if(t.dataset.tq!=null){ const en=TQ[+t.dataset.tq]; if(en){ pendingFind=en.find||en.text; openPage(en.k); } return; }
  if(t.dataset.pbought){ const p=S.parts.find(x=>x.id===t.dataset.pbought); if(p){ p.bought=!p.bought; save("parts"); keep(); } return; }
  if(t.dataset.pdel){ const i=S.parts.findIndex(x=>x.id===t.dataset.pdel); if(i>=0){ const [g]=S.parts.splice(i,1); save("parts"); keep(); toast("Deleted “"+g.name.slice(0,40)+"”",()=>{ S.parts.splice(i,0,g); save("parts"); keep(); }); } return; }
  if(t.dataset.ldel){ const i=S.log.findIndex(x=>x.id===t.dataset.ldel); if(i>=0){ const [g]=S.log.splice(i,1); save("log"); keep(); toast("Log entry deleted",()=>{ S.log.splice(i,0,g); save("log"); keep(); }); } return; }
  if(t.dataset.logsvc){ const s=SVC.find(x=>x.id===t.dataset.logsvc); logPrefill={what:s.name,svc:[s.id]}; render(); const f=$("#addLog"); if(f){ f.scrollIntoView({block:"start"}); const w=$("#lMiles"); if(w) w.focus({preventScroll:true}); } return; }
  if(t.dataset.step!=null){ e.stopPropagation(); if(current) toggleStep(current.key,+t.dataset.step,t); return; }
  if(t.id==="nextStep"){ if(!current) return; const lis=[...document.querySelectorAll("#doc ol > li")], done=new Set(S.steps[current.key]||[]), i=lis.findIndex((li,j)=>!done.has(j));
    if(i<0) return; toggleStep(current.key,i,lis[i].querySelector(".stepck")); const nxt=document.querySelector("#doc li.step.current");
    if(nxt){ const y=nxt.getBoundingClientRect().top+window.scrollY-window.innerHeight/3; window.scrollTo({top:Math.max(0,y),behavior:"smooth"}); } return; }
  if(t.id==="pUnlink"){ pendingPartPage=null; keep(); return; }
  if(t.id==="ivReset"){ S.maint={}; save("maint"); keep(); toast("Intervals reset to Clark's defaults"); return; }
  if(t.id==="clearSteps"){ if(current){ const k=current.key, old=S.steps[k]; delete S.steps[k]; save("steps"); syncJobDone(k); keep(); toast("Steps cleared",()=>{ S.steps[k]=old; save("steps"); keep(); }); } return; }
  if(t.id==="bkSave"){ saveBackup(); return; }
  if(t.id==="garageBtn"&&(lpFired||$("#sizePop"))){ lpFired=false; e.preventDefault(); if($("#sizePop")&&Date.now()-popAt>900) closeSizePop(true); return; }
  if(t.id==="garageBtn"){ S.ui.garage=!S.ui.garage; lsSet("ui",S.ui); applyGarage(); toast(S.ui.garage?"Garage mode on. Hold the button to change the text size.":"Garage mode off"); return; }
  if(t.id==="toParts"){ if(current) openPartsPicker(current.key); return; }
},true);
document.addEventListener("submit",e=>{
  if(e.target.id==="addPart"){ e.preventDefault(); const name=$("#pName").value.trim(); if(!name) return;
    S.parts.push({id:uidMake(),name:name.slice(0,120),pn:$("#pPn").value.trim().slice(0,40),price:$("#pPrice").value===""?"":Math.max(0,+$("#pPrice").value),qty:Math.max(1,parseInt($("#pQty").value,10)||1),bought:false,k:pendingPartPage||null,at:Date.now()});
    save("parts"); render(); toast("Added to your parts list"); const n=$("#pName"); if(n) n.focus(); }
  if(e.target.id==="addLog"){ e.preventDefault(); const what=$("#lWhat").value.trim(); if(!what) return;
    const miles=$("#lMiles").value===""?null:Math.max(0,parseInt($("#lMiles").value,10)||0);
    const svc=[...document.querySelectorAll(".svcpick input:checked")].map(i=>i.value);
    S.log.push({id:uidMake(),date:$("#lDate").value||today(),miles,what:what.slice(0,200),cost:$("#lCost").value===""?null:Math.max(0,+$("#lCost").value),svc,at:Date.now()});
    if(miles&&miles>(+S.car.miles||0)){ S.car.miles=miles; save("car"); }
    save("log"); logPrefill=null; render(); toast("Logged"); }
});
document.addEventListener("change",e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.addph){ const files=[...el.files]; el.value=""; if(files.length) addPhotos(el.dataset.addph,files); return; }
  if(el.id==="bkFile"){ const f=el.files[0]; el.value=""; if(f) restoreBackup(f); return; }
  if(el.id==="bkPhotos"){ bkPhotos=el.checked; return; }
  if(el.id==="odo"){ S.car.miles=el.value===""?null:Math.max(0,parseInt(el.value,10)||0); save("car"); const y=window.scrollY; render(); window.scrollTo(0,y); return; }
  if(el.dataset&&(el.dataset.ivmi||el.dataset.ivmo)){ const id=el.dataset.ivmi||el.dataset.ivmo, f=el.dataset.ivmi?"mi":"mo", s=SVC.find(x=>x.id===id);
    const m=Object.assign({},S.maint[id]||{}); m[f]=el.value===""?0:Math.max(0,parseInt(el.value,10)||0); if(m.mi===s.mi) delete m.mi; if(m.mo===s.mo) delete m.mo;
    if(Object.keys(m).length) S.maint[id]=m; else delete S.maint[id]; save("maint"); const y=window.scrollY; render(); window.scrollTo(0,y); const d=document.querySelector(".inpanel"); if(d) d.open=true; window.scrollTo(0,y); return; }
});
document.addEventListener("input",e=>{
  if(e.target.id==="tqq"){ tqQuery=e.target.value; clearTimeout(tqQuery.t); const pos=e.target.selectionStart; render(); const n=$("#tqq"); if(n){ n.focus(); try{n.setSelectionRange(pos,pos)}catch(x){} } }
});

/* ---------- Car setup (first run) and settings ---------- */
const YEARS=[];for(let y=1982;y<=1991;y++)YEARS.push(y);
function carFields(pfx,forSetup){
  const c=S.car;
  return '<div class="form">'+
    '<label class="wide" for="'+pfx+'Vin">VIN (optional)<input id="'+pfx+'Vin" type="text" maxlength="17" placeholder="17 characters, e.g. WP0AA0942JN4…" value="'+esc(c.vin||"")+'" autocomplete="off" autocapitalize="characters" spellcheck="false"><span class="fine" id="'+pfx+'VinOut">'+(c.vin?(()=>{const d=decodeVin(c.vin);return d&&!d.err?esc([d.year,d.typeName].filter(Boolean).join(" · ")):""})():'On the dash by the windshield, driver\'s side. Fills in the year and model for you.')+'</span></label>'+
    '<label for="'+pfx+'Year">Model year<select id="'+pfx+'Year"'+(forSetup?' required':'')+'>'+(forSetup&&!c.setup?'<option value="">Choose…</option>':'')+YEARS.map(y=>'<option'+(y===c.year&&(c.setup||!forSetup)?' selected':'')+'>'+y+'</option>').join("")+'</select></label>'+
    '<label for="'+pfx+'Model">Model<select id="'+pfx+'Model"'+(forSetup?' required':'')+'>'+(forSetup&&!c.setup?'<option value="">Choose…</option>':'')+Object.keys(MODEL_NAME).map(m=>'<option value="'+m+'"'+(m===c.model&&(c.setup||!forSetup)?' selected':'')+'>'+MODEL_NAME[m]+'</option>').join("")+'</select></label>'+
    '<label for="'+pfx+'Miles">Odometer (miles)<input id="'+pfx+'Miles" type="number" inputmode="numeric" min="0" step="1" placeholder="e.g. 118500" value="'+esc(c.miles||"")+'"'+(forSetup?' required':'')+'></label>'+
    '<label for="'+pfx+'Name">Name of the car or build<input id="'+pfx+'Name" type="text" maxlength="60" placeholder="e.g. Guards Red project" value="'+esc(c.name||"")+'"></label>'+
  '</div>';
}
function viewSetup(){
  return '<section class="view setup">'+
    '<div><p class="eyebrow">Welcome</p><h2 class="sec">Tell us about your car</h2></div>'+
    '<p class="lede">The app uses this to dim pages that don\'t apply to your car and to suggest jobs from Porsche\'s maintenance schedule for your mileage. You can change any of it later in Settings.</p>'+
    '<form class="panel pform" id="setupForm"><h3>Your car</h3>'+carFields("su",true)+
      '<div class="pad">'+stripHTML(own("car"),"Photos of the car as it sits")+'</div>'+
      '<div class="pad row-actions"><button class="btn primary" type="submit">Start using the app</button><button class="btn" type="button" id="setupSkip">Skip for now</button>'+(S.fleet.prev&&S.fleet.cars[S.fleet.prev]?'<button class="btn" type="button" id="setupCancel">Cancel adding this car</button>':'')+'</div>'+
    '</form>'+
    creditLine()+
  '</section>';
}
function readCarForm(pfx){
  const y=$("#"+pfx+"Year"), m=$("#"+pfx+"Model"), mi=$("#"+pfx+"Miles"), n=$("#"+pfx+"Name"), v=$("#"+pfx+"Vin");
  if(v) S.car.vin=v.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,17);
  if(y&&y.value) S.car.year=+y.value;
  if(m&&m.value) S.car.model=m.value;
  if(mi) S.car.miles=mi.value===""?null:Math.max(0,parseInt(mi.value,10)||0);
  if(n) S.car.name=n.value.trim().slice(0,60);
}
function viewSettings(){
  return '<section class="view">'+
    '<div><p class="eyebrow carname">'+esc(S.car.name||carLabel())+'</p><h2 class="sec">Settings</h2></div>'+
    '<div class="groups">'+fleetPanel()+
    '<form class="panel pform" id="carForm"><h3>'+(fleetList().length>1?'This car':'My car')+'</h3>'+carFields("st",false)+
      '<div class="pad">'+stripHTML(own("car"),"Photos of the car")+'</div>'+
      '<div class="pad col"><label class="tick"><input type="checkbox" id="fitOnly"'+(S.car.fitOnly?' checked':'')+'> Hide pages that don\'t apply to my car</label>'+
      '<p class="fine">Pages for other models (Turbo-only, 16V-only, pre-1985.5) are dimmed, or hidden if you tick the box. Changes save as you make them.</p></div></form>'+
    '<div class="panel"><h3>Display</h3><div class="pad col"><label class="tick"><input type="checkbox" id="setGarage"'+(S.ui.garage?' checked':'')+'> Garage mode: bigger text, and the screen stays on</label>'+
      '<label class="scalerow" for="setScale"><span>Garage mode text size <b id="setScaleVal">'+Math.round(gscale()*100)+'%</b></span><input type="range" id="setScale" min="'+GS_MIN*100+'" max="'+GS_MAX*100+'" step="5" value="'+Math.round(gscale()*100)+'"></label>'+
      '<p class="fine">Tip: hold the garage mode button at the top to change the size from any page.</p>'+
      '<label class="tick">Colors <select id="setTheme" class="sel"><option value="dark"'+(!S.ui.theme||S.ui.theme==="dark"?' selected':'')+'>Night Shift (dark)</option><option value="light"'+(S.ui.theme==="light"?' selected':'')+'>Light</option><option value="system"'+(S.ui.theme==="system"?' selected':'')+'>Match my device</option></select></label>'+
      '<div class="ncrow"><span>Car name color</span><button class="btn small" type="button" id="nameColorBtn"><span class="swatch" style="background:'+nameColor()+'"></span>'+esc(colorName(nameColor()))+'</button></div></div></div>'+
    '<div class="panel"><h3>Your data</h3><div class="pad col"><p class="fine">Save everything to a file, or restore from one.</p><div class="row-actions"><button class="btn" type="button" data-gogarage="backup">'+ICON.down+'Backup and restore</button><button class="btn" type="button" id="rerunSetup">Run first-time setup again</button></div></div></div>'+
    '</div>'+creditLine()+
  '</section>';
}

/* ---------- Car name color ---------- */
const PAINTS=[["Guards Red","#c8102e"],["Indian Red","#b3262b"],["Garnet Red Metallic","#6d1a2a"],["Velvet Red Metallic","#7b2036"],["Cassis Red Metallic","#5c1a35"],["Amethyst Metallic","#5e4b78"],["Black","#151515"],["Grand Prix White","#f1efe6"],
  ["Linen Grey Metallic","#b5afa1"],["Meteor Metallic","#8f9399"],["Stone Grey Metallic","#7c7d77"],["Kalahari Beige Metallic","#c2ab82"],["Baltic Blue Metallic","#3c516f"],["Diamond Blue Metallic","#a3b6c9"],["Venetian Blue Metallic","#2f4677"],["Granite Green Metallic","#49584b"]];
const BRIGHTS=[["Amber","#ffb020"],["Orange","#ff7a1a"],["Yellow","#ffd400"],["Lime","#a3e635"],["Green","#22c55e"],["Teal","#14b8a6"],["Cyan","#22d3ee"],["Sky","#38bdf8"],
  ["Blue","#3b82f6"],["Indigo","#6366f1"],["Violet","#8b5cf6"],["Magenta","#d946ef"],["Pink","#ec4899"],["Rose","#f43f5e"],["White","#ffffff"],["Grey","#9ca3af"]];
const NAME_DEFAULT="#c8102e";
const nameColor=()=>/^#[0-9a-f]{6}$/i.test(S.car.nameColor||"")?S.car.nameColor:NAME_DEFAULT;
const colorName=c=>{ const f=[...PAINTS,...BRIGHTS].find(x=>x[1].toLowerCase()===c.toLowerCase()); return f?f[0]:c; };
function lum(hex){ const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)); return .2126*c[0]+.7152*c[1]+.0722*c[2]; }
function applyNameColor(){
  const c=nameColor(), L=lum(c), dark=effTheme()==="dark";
  /* A soft halo keeps dark paints readable on the dark theme, and light paints readable on the light theme. */
  const sh=dark&&L<.12 ? "0 0 1px rgba(255,255,255,.9),0 0 4px rgba(255,255,255,.55)" : !dark&&L>.55 ? "0 0 1px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.6)" : "none";
  /* A style element rather than inline styles on <html>, which a host page may rewrite. */
  let st=document.getElementById("nameColorStyle"); if(!st){ st=document.createElement("style"); st.id="nameColorStyle"; document.head.appendChild(st); }
  st.textContent=":root{--name-color:"+c+";--name-shadow:"+sh+"}";
}
function openNameColor(){
  const cur=nameColor(), sw=([n,c])=>'<button type="button" data-nc="'+c+'" style="background:'+c+'" aria-pressed="'+(c.toLowerCase()===cur.toLowerCase())+'" aria-label="'+esc(n)+'" title="'+esc(n)+'"></button>';
  const o=document.createElement("div"); o.className="sheet"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Name color");
  o.innerHTML='<div class="card"><div class="shead"><div><p class="eyebrow">Name color</p><h3>Pick a color for your car\'s name</h3></div><button class="iconbtn" type="button" data-sclose aria-label="Close">'+ICON.x+'</button></div>'+
    '<p class="ncname" id="ncName">'+esc(colorName(cur))+'</p>'+
    '<div class="nclist"><p class="eyebrow">944 factory paints, 1982 to 1991</p><div class="ncgrid">'+PAINTS.map(sw).join("")+'</div><p class="fine">Screen shades are close to the real paints, not exact matches.</p></div>'+
    '<div class="nclist"><p class="eyebrow">More colors</p><div class="ncgrid">'+BRIGHTS.map(sw).join("")+'</div></div>'+
    '<div class="row-actions sfoot"><button class="btn" type="button" data-nc="'+NAME_DEFAULT+'">Back to Guards Red</button><button class="btn" type="button" data-sclose>Close</button></div></div>';
  document.body.appendChild(o); const prevOv=document.body.style.overflow; document.body.style.overflow="hidden";
  const close=()=>{ o.remove(); document.body.style.overflow=prevOv; };
  /* Name preview on mouse hover only. On iPhone, changing the page during a tap's hover makes the tap a hover and swallows the click. */
  o.addEventListener("pointerover",e=>{ if(e.pointerType!=="mouse") return; const b=e.target.closest("[data-nc]"); if(b&&b.title) $("#ncName").textContent=b.title; });
  o.addEventListener("focusin",e=>{ const b=e.target.closest("[data-nc]"); if(b&&b.title&&e.target.matches(":focus-visible")) $("#ncName").textContent=b.title; });
  const pick=b=>{ const c=b.dataset.nc;
    o.querySelectorAll("[data-nc]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.nc===c&&x.closest(".ncgrid")?"true":"false"));
    $("#ncName").textContent=colorName(c);
    S.car.nameColor=c; save("car"); applyNameColor(); close();
    try{ const y=window.scrollY; render(); window.scrollTo(0,y); }catch(err){}
    toast("Name color: "+colorName(c)); };
  /* Pick on touch release as well as click: some phone web views swallow the click on a tap. */
  let down=null, picked=0;
  o.addEventListener("pointerdown",e=>{ down=e.pointerType==="mouse"?null:{x:e.clientX,y:e.clientY,b:e.target.closest("[data-nc]")}; });
  o.addEventListener("pointerup",e=>{ const d=down; down=null; if(!d||!d.b) return; if(Math.abs(e.clientX-d.x)>12||Math.abs(e.clientY-d.y)>12) return;
    if(e.target.closest("[data-nc]")!==d.b) return; picked=Date.now(); e.preventDefault(); pick(d.b); });
  o.addEventListener("click",e=>{ const b=e.target.closest("[data-nc]");
    if(b){ if(Date.now()-picked>800) pick(b); return; }
    if(e.target===o||e.target.closest("[data-sclose]")) close(); });
  o.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  const f=o.querySelector('[aria-pressed="true"]')||o.querySelector("[data-nc]"); f.focus();
}
document.addEventListener("click",e=>{ if(e.target.closest("#nameColorBtn")) openNameColor(); });

/* ---------- Jobs suggested for the car's mileage ---------- */
// How much each job matters to the car's health. 3 = critical (the 944 engine is an interference design:
// a failed timing belt bends valves), 2 = high, 1 = medium, 0 = low. "Due soon" drops one level.
const IMPORTANCE={belts:3,beltchk:3,stud:3,rollers:3,wpump:3,oil:2,brakefl:2,coolant:2,plugs:1,inspect:1,trans:1,accbelt:1,air:0};
const IMP_LABEL=["Low","Medium","High","Critical"];
const IMP_WHY=["Routine upkeep; nothing breaks if it waits a little.","Keeps things running well; plan it soon.","Neglect causes real wear or unsafe brakes.","Failure can wreck the engine (bent valves) or leave you stranded."];
const yrs=mo=>mo%12?mo+" months":mo===12?"year":(mo/12)+" years";
function suggestions(){
  const M=+S.car.miles||0, out=[];
  svcFor().forEach(s=>{
    const st=svcStatus(s), iv=st.iv; let why=null, rank=9;
    if(st.last){ if(st.state==="over"){ why=st.msg; rank=0; } else if(st.state==="soon"){ why=st.msg; rank=2; } }
    else if(iv.mi&&M){
      if(M>=iv.mi){ why="Every "+num(iv.mi)+" mi"+(iv.mo?" or "+(iv.mo===12?"1 year":yrs(iv.mo)):"")+". Last due at "+num(Math.floor(M/iv.mi)*iv.mi)+" mi, and there's no record in your log."; rank=1; }
      else if(iv.mi-M<=5000){ why="First due at "+num(iv.mi)+" mi, in "+num(iv.mi-M)+" mi."; rank=2; }
    } else if(!iv.mi&&iv.mo){ why="Every "+yrs(iv.mo)+", whatever the mileage. No record in your log."; rank=1; }
    if(why){ const imp=Math.max(0,(IMPORTANCE[s.id]!=null?IMPORTANCE[s.id]:1)-(rank===2?1:0)); out.push({s,why,rank,imp}); }
  });
  return out.sort((a,b)=>b.imp-a.imp||a.rank-b.rank);
}
function suggestPanel(){
  if(!S.car.miles) return '<div class="empty"><strong>Add your mileage to see suggested jobs</strong>Enter the odometer reading in <button class="linkchip" type="button" data-tab-go="settings">Settings</button> and the app lists the jobs Porsche\'s schedule calls for at that mileage.</div>';
  const L=suggestions();
  return '<div class="panel"><h3>Suggested at '+num(S.car.miles)+' mi<small>'+L.length+'</small></h3>'+
    '<p class="pad fine bb">From Porsche\'s maintenance schedule as set out in Clark\'s <button class="linkchip" type="button" data-open="shop-manual/maint-01.htm">Maintenance Schedule</button>, with Clark\'s advice on oil, belts and the water pump. Log a job in Garage › Service log and it leaves this list.</p>'+
    '<p class="pad fine bb implegend"><span class="imp i3"><i></i>Critical</span> can wreck the engine or strand you · <span class="imp i2"><i></i>High</span> real wear or safety · <span class="imp i1"><i></i>Medium</span> plan it soon · <span class="imp i0"><i></i>Low</span> routine</p>'+
    (L.length?'<ul class="rows">'+L.map(x=>{ const inP=S.tasks.some(t=>t.text===x.s.name); const it=itemFor(x.s.k);
      return '<li class="row svc '+(x.rank===0?'over':x.rank===1?'none':'soon')+'"><div class="main static"><span class="t"><span class="imp i'+x.imp+'" title="'+esc(IMP_WHY[x.imp])+'"><i aria-hidden="true"></i>'+IMP_LABEL[x.imp]+'</span> '+esc(x.s.name)+'</span><span class="s"><span>'+esc(x.why)+'</span></span>'+
        '<button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span>'+(it.code?'<span class="code">'+esc(it.code)+'</span> ':'')+esc(it.title)+'</span></button></div>'+
        '<button class="btn small" type="button" data-sugadd="'+x.s.id+'"'+(inP?' disabled':'')+'>'+(inP?'In project':ICON.plus+'Add')+'</button></li>'; }).join("")+'</ul>'
      :'<p class="pad">Nothing is due at this mileage. Nice.</p>')+
  '</div>';
}
document.addEventListener("click",e=>{
  const t=e.target.closest("#setupSkip,#rerunSetup,[data-sugadd],[data-gogarage],#settingsBtn");
  if(!t) return;
  if(t.id==="setupSkip"){ S.car.setup=true; save("car"); if(S.fleet.prev){ S.fleet.prev=null; saveFleetAll(); } render(); return; }
  if(t.id==="rerunSetup"){ S.car.setup=false; save("car"); render(); window.scrollTo(0,0); return; }
  if(t.id==="settingsBtn"){ current=null; backStack.length=0; $("#q").value=""; if(location.hash!=="#settings") location.hash="#settings"; else render(); window.scrollTo(0,0); return; }
  if(t.dataset.gogarage){ goGarage(t.dataset.gogarage); return; }
  if(t.dataset.sugadd){ const s=SVC.find(x=>x.id===t.dataset.sugadd); if(s&&!S.tasks.some(x=>x.text===s.name)){ addTask(s.name,s.k); toast("Added to your project"); const y=window.scrollY; render(); window.scrollTo(0,y); } return; }
},true);
document.addEventListener("submit",e=>{
  if(e.target.id==="setupForm"){ e.preventDefault(); readCarForm("su"); S.car.setup=true; save("car"); if(S.fleet.prev){ S.fleet.prev=null; saveFleetAll(); } current=null; if(location.hash!=="#project") location.hash="#project"; else render(); window.scrollTo(0,0); toast("All set. Here are the jobs suggested for your car."); }
  if(e.target.id==="carForm"){ e.preventDefault(); }
});
document.addEventListener("change",e=>{
  const id=e.target.id||"";
  if(/^st(Year|Model|Miles|Name|Vin)$/.test(id)){ readCarForm("st"); save("car"); const y=window.scrollY; render(); window.scrollTo(0,y); toast("Saved"); }
  if(id==="setTheme"){ S.ui.theme=e.target.value||null; lsSet("ui",S.ui); applyTheme(); }
  if(id==="setGarage"){ S.ui.garage=e.target.checked; lsSet("ui",S.ui); applyGarage(); }
});

/* ---------- Money on jobs, and money-pit achievements ---------- */
const ACH=[
 {amt:25,title:"Gateway Wrench",joke:"That's how it starts. Nobody in history has spent just $25 on a 944.",icon:"🔧"},
 {amt:100,title:"Benjamin Has Left the Building",joke:"A hundred dollars in, and the car hasn't even noticed.",icon:"💵"},
 {amt:500,title:"Parts Counter Regular",joke:"The parts guy now knows your name, your VIN and your sigh.",icon:"🧾"},
 {amt:1000,title:"Four-Figure Club",joke:"A grand in and it still drips. It's not a leak, it's marking its territory.",icon:"🛢️"},
 {amt:5000,title:"Certified Money Pit",joke:"Porsche: a German word, meaning \"sorry kids, there goes the vacation fund!\"",icon:"🪙",img:"icons/ach-5000.png",alt:"A drip pan under the engine, filling with gold coins instead of oil"},
 {amt:10000,title:"Could've Bought Another 944",joke:"Ten grand. You could have bought a second 944. It would also need a timing belt.",icon:"🏆",img:"icons/ach-10000-crest.svg",alt:"A 944 key swinging from a hook, with a red leather 944 fob and a brass 10K tag"}
];
const jobCost=t=>+t.cost||0;
function jobMoney(){ let spent=0,pending=0; S.tasks.forEach(t=>{ if(t.done) spent+=jobCost(t); else pending+=jobCost(t); }); return {spent,pending}; }
let editCost=null, achShowing=false;
function costChip(t){
  if(editCost===t.id) return '<form class="costedit" data-costform="'+esc(t.id)+'"><span>$</span><input type="number" inputmode="decimal" min="0" step="0.01" value="'+(t.cost!=null&&t.cost!==""?esc(t.cost):"")+'" placeholder="'+(typicalCost(t)?(t.done?'Typical $':'Avg. $')+typicalCost(t):(t.done?'What it cost':'Estimate'))+'" aria-label="Cost of this job"><button class="btn small primary" type="submit">Save</button>'+(typicalCost(t)?'<span class="fine wide">Typical DIY parts cost for this job. Yours will vary.</span>':'')+'</form>';
  const pt=t.k?partsTotal(t.k):0;
  return '<button class="costchip'+(t.cost?' has':'')+'" type="button" data-cost="'+esc(t.id)+'">'+(t.cost?money(+t.cost)+(t.done?'':' est.'):'+ Add cost')+'</button>'+(pt&&!t.done?'<span class="fine partsin">'+money(pt)+' in parts</span>':'');
}
function achPanel(){
  const got=ACH.filter(a=>S.ach[a.amt]);
  return '<div class="panel"><h3>Money-pit achievements<small>'+got.length+' / '+ACH.length+'</small></h3><ul class="achs">'+ACH.map(a=>{ const g=S.ach[a.amt];
    return '<li class="ach'+(g?' got':'')+'"><span class="medal" aria-hidden="true">'+(g?a.icon:'🔒')+'</span><div class="body"><span class="t">'+(g?esc(a.title):'Spend '+money(a.amt)+' to unlock')+'</span>'+
      (g?'<span class="joke">'+esc(a.joke)+'</span><span class="fine">Unlocked '+esc(new Date(g.at).toLocaleDateString())+' at '+money(a.amt)+'</span>'+stripHTML(own("ach:"+a.amt)):'<span class="fine">'+money(Math.max(0,a.amt-jobMoney().spent))+' to go</span>')+'</div></li>'; }).join("")+'</ul></div>';
}
function checkAch(){
  if(!loaded||!S.car.setup) return;
  const {spent}=jobMoney(), fresh=ACH.filter(a=>spent>=a.amt&&!S.ach[a.amt]);
  if(!fresh.length) return;
  fresh.forEach(a=>S.ach[a.amt]={at:Date.now()}); save("ach");
  if(!achShowing) showAch(fresh[fresh.length-1]);
}
function showAch(a){
  achShowing=true;
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const o=document.createElement("div"); o.className="achfx"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Achievement unlocked");
  let rain=""; if(!reduce){ const bits=["💸","💵","🔧","🪙","💰","🔩"]; for(let i=0;i<42;i++) rain+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;animation-delay:'+(Math.random()*1.6).toFixed(2)+'s;animation-duration:'+(2.2+Math.random()*1.8).toFixed(2)+'s;font-size:'+(18+Math.random()*22|0)+'px">'+bits[i%bits.length]+'</i>'; }
  o.innerHTML='<div class="rain" aria-hidden="true">'+rain+'</div><div class="card"><p class="eyebrow">Achievement unlocked · '+money(a.amt)+' spent</p>'+(a.img?'<img class="achimg" src="'+a.img+'" alt="'+esc(a.alt||"")+'">':'<div class="big" aria-hidden="true">'+a.icon+'</div>')+'<h3>'+esc(a.title)+'</h3><p class="joke">'+esc(a.joke)+'</p>'+
    '<p class="fine">Mark the moment with a photo of the car as it is now, or of your face when you added up the receipts.</p>'+stripHTML(own("ach:"+a.amt))+
    '<div class="row-actions"><button class="btn primary" type="button" id="achClose">Keep wrenching</button></div></div>';
  document.body.appendChild(o); fillStrips();
  try{ if(navigator.vibrate) navigator.vibrate([60,40,60]); }catch(e){}
  const close=()=>{ o.remove(); achShowing=false; const y=window.scrollY; render(); window.scrollTo(0,y); };
  o.querySelector("#achClose").onclick=close;
  o.addEventListener("keydown",e=>{ if(e.key==="Escape"||(IS_TV&&e.key==="Backspace")){ e.preventDefault(); close(); } });
  setTimeout(()=>o.querySelector("#achClose").focus({preventScroll:true}),60);
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-cost]"); if(!t) return;
  editCost=t.dataset.cost; const y=window.scrollY; render(); window.scrollTo(0,y);
  const i=document.querySelector('[data-costform="'+editCost+'"] input'); if(i) i.focus();
},true);
document.addEventListener("submit",e=>{
  const f=e.target.closest("[data-costform]"); if(!f) return; e.preventDefault();
  const tk=S.tasks.find(x=>x.id===f.dataset.costform), v=f.querySelector("input").value;
  if(tk){ tk.cost=v===""?null:Math.max(0,Math.round(+v*100)/100); save("tasks"); }
  editCost=null; const y=window.scrollY; render(); window.scrollTo(0,y);
});

/* ---------- Light / dark switch ---------- */
function effTheme(){ const t=S.ui.theme||"dark"; return t!=="system"?t:((window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"); }
function applyTheme(){
  if(themeAttr()) document.documentElement.setAttribute("data-theme",themeAttr()); else document.documentElement.removeAttribute("data-theme");
  try{ applyNameColor(); }catch(e){}
  const b=document.getElementById("themeBtn"); if(!b) return; const dark=effTheme()==="dark";
  b.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode"); b.title=b.getAttribute("aria-label");
  b.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
}
document.addEventListener("click",e=>{ if(!e.target.closest("#themeBtn")) return; S.ui.theme=effTheme()==="dark"?"light":"dark"; lsSet("ui",S.ui); applyTheme(); },true);

/* ---------- Typical job costs (rough DIY parts prices in USD, a guide only) ---------- */
const TYPICAL={
 "eng-05":350,"eng-06":350,"cool-07":250,"cam-03":60,"cam-01":120,"lube-09":40,"lube-01":40,"cool-02":50,"eng-11":250,"eng-12":250,
 "eng-17":60,"ign-01":80,"eng-18":30,"fuel-03":30,"brake-01":25,"brake-02":250,"brake-04":200,"brake-06":180,"clutch-02":90,"clutch-04":110,
 "clutch-01":900,"trans-06":60,"susp-10":400,"susp-14":60,"susp-01":150,"susp-02":400,"susp-03":250,"susp-08":120,"susp-09":200,"susp-11":200,
 "body-06":50,"body-22":15,"body-19":70,"body-23":60,"af-01":25,"fuel-10":200,"fuel-02":300,"fuel-07":120,"fuel-18":80,"steer-02":250,
 "elect-01":250,"elect-02":200,"lube-06":60,"lube-08":40,"cyl-02":300,"cool-04":300,"cool-08":40,"hvac-03":150,"lube-07":350,"cam-04":250
};
function typicalCost(t){ if(!t||!t.k) return null; const m=t.k.match(/([a-z]+-\d+)\.htm$/); return m&&TYPICAL[m[1]]||null; }

/* ---------- Parts Clark lists on a page (from the page's parts tables) ---------- */
const PNRE=/\b(?:9\d\d|999|000|900)[ .-]?\d{3}[ .-]?\d{3}[ .-]?\d{2}\b/;
const pageParts={};
const PARTS_ALSO={"shop-manual/eng-05.htm":"shop-manual/eng-04.htm","shop-manual/eng-06.htm":"shop-manual/eng-04.htm","shop-manual/eng-10.htm":"shop-manual/eng-04.htm","shop-manual/cyl-01.htm":"shop-manual/cyl-02.htm","shop-manual/lube-09.htm":"shop-manual/lube-01.htm"};
function partsFor(key){
  if(pageParts[key]) return pageParts[key];
  if(PARTS_ALSO[key]){ const own=partsOn(key), pns=new Set(own.map(p=>p.pn)); return pageParts[key]=own.concat(partsOn(PARTS_ALSO[key]).filter(p=>!pns.has(p.pn))); }
  return pageParts[key]=partsOn(key);
}
const partsOnCache={};
function partsOn(key){
  if(partsOnCache[key]) return partsOnCache[key];
  const pg=PAGES[key], out=[]; if(!pg||!PNRE.test(pg.text)) return partsOnCache[key]=out;
  const root=new DOMParser().parseFromString('<div id="r">'+pg.html+'</div>',"text/html").getElementById("r"), seen=new Set();
  root.querySelectorAll("tr").forEach(tr=>{
    if(tr.querySelector("tr")) return;
    const cells=[...tr.children].map(td=>td.textContent.replace(/\s+/g," ").trim()).filter(Boolean);
    const full=cells.join(" · "); if(full.length>200) return;
    const pnCell=cells.find(c=>PNRE.test(c)); if(!pnCell) return;
    const pn=pnCell.match(PNRE)[0].replace(/[.-]/g," ");
    if(seen.has(pn)) return; seen.add(pn);
    const isMeta=c=>c===pnCell||/^\$/.test(c)||/^\d+\*?$/.test(c)||/^(ALL|All|N\/A)$/.test(c)||/^((19)?\d\d(\.\d)?\s*[-–]\s*(19)?\d\d(\.\d)?|(19)?\d\d)$/.test(c)||/^(9\d\d|924|944|928|951|968)\b/.test(c)||/^M\d\d[.\d]/.test(c)||PNRE.test(c);
    let name=cells.find(c=>!isMeta(c)&&/[a-z]{3}/i.test(c))||"";
    name=name.replace(PNRE,"").replace(/\s*[-–(]\s*$/,"").trim();
    const pm=full.match(/\$\s?(\d+(?:\.\d\d)?)/);
    const fit=cells.filter(c=>c!==pnCell&&c!==name&&!/^\$/.test(c)).join(" · ");
    const offers=(PRICES.prices||{})[pn.replace(/ /g,"")]||[];
    out.push({pn,name:name||"Part",fit,clark:pm?+pm[1]:null,offers,price:offers.length?offers[0].price:(pm?+pm[1]:null),src:offers.length?offers[0].seller+(offers[0].brand?" · "+offers[0].brand:""):(pm?"Clark's Garage (older price)":"")});
  });
  return partsOnCache[key]=out;
}
function openPartsPicker(key){
  const list=partsFor(key);
  if(!list.length){ pendingPartPage=key; goGarage("parts"); setTimeout(()=>{ const n=$("#pName"); if(n){ n.scrollIntoView({block:"center"}); n.focus(); } toast("Clark doesn't list parts for this job. Add them here."); },60); return; }
  const it=itemFor(key);
  const o=document.createElement("div"); o.className="sheet"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Parts for this job");
  o.innerHTML='<div class="card"><div class="shead"><div><p class="eyebrow">Parts Clark lists for</p><h3>'+esc(fullTitle(it))+'</h3></div><button class="iconbtn" type="button" data-sclose aria-label="Close">'+ICON.x+'</button></div>'+
    '<div class="ppbar"><span class="fine" id="ppCount">Nothing ticked yet</span><button class="btn primary small" type="button" id="ppAddTop" disabled>Add to parts list</button></div>'+'<p class="fine">Tick the parts you need. Rows cover different years and models, so pick the ones for your '+esc(carLabel())+'. Prices are shown where Clark gave one.</p>'+
    '<label class="tick allrow"><input type="checkbox" id="ppAll"> Select all ('+list.length+')</label>'+
    '<ul class="pplist">'+list.map((p,i)=>'<li><label class="tick"><input type="checkbox" data-pp="'+i+'"><span class="pp"><span class="t">'+esc(p.name)+'</span><span class="s"><span class="code">'+esc(p.pn)+'</span>'+(p.price!=null?'<b>'+money(p.price)+'</b>':'<span>No price found</span>')+'</span>'+(p.fit?'<span class="fine">'+esc(p.fit)+'</span>':'')+
      (p.offers.length?'<span class="offers">'+p.offers.map(o=>'<a class="ext" href="'+esc(o.url)+'" target="_blank" rel="noopener">'+esc(o.seller)+' · '+(o.oem?'<b class="oem">Genuine Porsche</b>':esc(o.brand||"Aftermarket"))+' '+money(o.price)+'</a>').join("")+'</span>':'')+
      (p.clark!=null?'<span class="fine">Clark\'s price when he wrote the page: '+money(p.clark)+'</span>':'')+'</span></label></li>').join("")+'</ul>'+
    (PRICES.asof?'<p class="fine">Prices: FCP Euro snapshot from '+esc(fmtDate(PRICES.asof))+'. The lowest is used when you add a part; tap a seller to check today\'s price. Suncoast Porsche, Pelican Parts and Rennline couldn\'t be checked automatically.</p>':'')+
    '<div class="row-actions sfoot"><button class="btn primary" type="button" id="ppAdd" disabled>Add to parts list</button><button class="btn" type="button" id="ppOther">Add a different part</button></div></div>';
  document.body.appendChild(o); document.body.style.overflow="hidden";
  const close=()=>{ o.remove(); document.body.style.overflow=""; };
  const boxes=()=>[...o.querySelectorAll("[data-pp]")];
  const upd=()=>{ const n=boxes().filter(b=>b.checked).length; o.querySelectorAll("#ppAdd,#ppAddTop").forEach(b=>{ b.disabled=!n; b.textContent=n?"Add "+n+" part"+(n===1?"":"s")+" to list":"Add to parts list"; }); o.querySelector("#ppCount").textContent=n?n+" ticked":"Nothing ticked yet"; o.querySelector("#ppAll").checked=n===list.length; };
  o.addEventListener("change",e=>{ if(e.target.id==="ppAll") boxes().forEach(b=>b.checked=e.target.checked); upd(); });
  o.addEventListener("input",upd); o.addEventListener("click",e=>{ if(e.target.closest(".pplist,.allrow")) setTimeout(upd,0); });
  o.addEventListener("click",e=>{
    if(e.target===o||e.target.closest("[data-sclose]")){ close(); return; }
    if(e.target.closest("#ppOther")){ close(); pendingPartPage=key; goGarage("parts"); setTimeout(()=>{ const n=$("#pName"); if(n) n.focus(); },60); return; }
    if(e.target.closest("#ppAdd,#ppAddTop")){ const pick=boxes().filter(b=>b.checked).map(b=>list[+b.dataset.pp]); let n=0;
      pick.forEach(p=>{ if(S.parts.some(x=>x.pn===p.pn&&x.k===key)) return; S.parts.push({id:uidMake(),name:p.name.slice(0,120),pn:p.pn,price:p.price!=null?p.price:"",src:p.src||"",url:p.offers.length?p.offers[0].url:"",qty:1,bought:false,k:key,at:Date.now()}); n++; });
      save("parts"); close(); const y=window.scrollY; render(); window.scrollTo(0,y); toast(n?n+" part"+(n===1?"":"s")+" added to your list":"Those are already on your list"); }
  });
  o.addEventListener("keydown",e=>{ if(e.key==="Escape"||(IS_TV&&e.key==="Backspace")){ e.preventDefault(); close(); } });
  setTimeout(()=>{ const f=o.querySelector("[data-pp]"); if(f) f.focus({preventScroll:true}); },50);
}

/* ---------- Work progress photos: before, during, after ---------- */
const STAGES=[["before","Before"],["during","During"],["after","After"]];
function wpCount(key){ let n=0; STAGES.forEach(([s])=>n+=phCounts.get(own("wp:"+key+":"+s))||0); return n; }
function wpSection(key){
  return '<div class="wpbox" id="wpBox"><div class="lbl">'+ICON.cam+' Work progress photos</div><div class="wpgrid">'+
    STAGES.map(([s,n])=>stripHTML(own("wp:"+key+":"+s),n)).join("")+'</div>'+
    ((phCounts.get("p:"+key)||0)?stripHTML("p:"+key,"Other photos"):'')+'</div>';
}
function openWork(key){
  const it=itemFor(key);
  const o=document.createElement("div"); o.className="sheet"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Work progress photos");
  o.innerHTML='<div class="card"><div class="shead"><div><p class="eyebrow">Work progress</p><h3>'+esc(fullTitle(it))+'</h3></div><button class="iconbtn" type="button" data-sclose aria-label="Close">'+ICON.x+'</button></div>'+
    '<p class="fine">Take or add photos for each stage. They stay with this job, below your notes on the page.</p>'+
    '<div class="wpgrid">'+STAGES.map(([s,n])=>stripHTML(own("wp:"+key+":"+s),n)).join("")+'</div>'+
    '<div class="row-actions sfoot"><button class="btn primary" type="button" data-sclose>Done</button></div></div>';
  document.body.appendChild(o); document.body.style.overflow="hidden"; fillStrips();
  const close=()=>{ o.remove(); document.body.style.overflow=""; const y=window.scrollY; render(); window.scrollTo(0,y); };
  o.addEventListener("click",e=>{ if(e.target===o||e.target.closest("[data-sclose]")) close(); });
  o.addEventListener("keydown",e=>{ if(e.key==="Escape"||(IS_TV&&e.key==="Backspace")){ e.preventDefault(); close(); } });
}
document.addEventListener("click",e=>{
  const t=e.target.closest("#toWork,[data-tparts]"); if(!t) return;
  if(t.id==="toWork"&&current){ openWork(current.key); return; }
  if(t.dataset.tparts){ openPartsPicker(t.dataset.tparts); return; }
},true);

let editPrice=null;
document.addEventListener("click",e=>{ const t=e.target.closest("[data-pprice]"); if(!t) return; editPrice=t.dataset.pprice; const y=window.scrollY; render(); window.scrollTo(0,y); const i=document.querySelector('[data-priceform] input'); if(i) i.focus(); },true);
document.addEventListener("submit",e=>{ const f=e.target.closest("[data-priceform]"); if(!f) return; e.preventDefault();
  const p=S.parts.find(x=>x.id===f.dataset.priceform), ins=f.querySelectorAll("input");
  if(p){ p.price=ins[0].value===""?"":Math.max(0,Math.round(+ins[0].value*100)/100); p.qty=Math.max(1,parseInt(ins[1].value,10)||1); save("parts"); }
  editPrice=null; const y=window.scrollY; render(); window.scrollTo(0,y); });
/* ---------- Breadcrumb links on a page: Shop Manual › chapter › group ---------- */
function crumbLinks(it){
  const b=(go,label)=>'<button type="button" class="crumbbtn" data-crumb="'+esc(go)+'">'+esc(label)+'</button>';
  if(it.site) return b("site|","Site")+(it.group?'<span class="sep">›</span>'+b("site|"+it.group,it.group):'');
  return b("manual|","Shop Manual")+'<span class="sep">›</span>'+b("manual|"+it.cat+"|",it.catName)+(it.group?'<span class="sep">›</span>'+b("manual|"+it.cat+"|"+it.group,it.group):'');
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-crumb]"); if(!t) return;
  const [tab,a,b]=t.dataset.crumb.split("|"); const group=tab==="site"?a:b;
  if(tab==="manual"&&a){ S.ui.cat=a; lsSet("ui",S.ui); }
  current=null; backStack.length=0; $("#q").value="";
  if(location.hash!=="#"+tab) location.hash="#"+tab; else render();
  setTimeout(()=>{ const el=group?document.querySelector('[data-group="'+CSS.escape(group)+'"]'):null;
    if(el){ const y=el.getBoundingClientRect().top+window.scrollY-130; window.scrollTo({top:Math.max(0,y)}); el.classList.add("flashp"); setTimeout(()=>el.classList.remove("flashp"),1800); const f=el.querySelector("button"); if(IS_TV&&f) f.focus({preventScroll:true}); }
    else window.scrollTo(0,0); },30);
},true);

/* ---------- Garage-mode text size: hold the button, or use Settings ---------- */
const GS_MIN=1, GS_MAX=5;
const gscale=()=>Math.min(GS_MAX,Math.max(GS_MIN,+S.ui.gscale||1.4));
function applyScale(){ document.documentElement.style.setProperty("--gs",gscale()); }
let lpTimer=null, lpFired=false, lpHold=null, popAt=0;
function openSizePop(){
  closeSizePop();
  if(!S.ui.garage){ S.ui.garage=true; lsSet("ui",S.ui); applyGarage(); }
  const o=document.createElement("div"); o.className="sizepop"; o.id="sizePop"; o.setAttribute("role","dialog"); o.setAttribute("aria-label","Garage mode text size");
  o.innerHTML='<div class="sp-h"><b>Garage mode text size</b><span class="fine sp-tip">Slide while holding, or drag the bar</span><span id="spVal">'+Math.round(gscale()*100)+'%</span></div>'+
    '<div class="sp-r"><span class="a1">A</span><input type="range" id="spRange" min="'+GS_MIN*100+'" max="'+GS_MAX*100+'" step="5" value="'+Math.round(gscale()*100)+'" aria-label="Text size"><span class="a2">A</span></div>'+
    '<div class="row-actions"><button class="btn small" type="button" id="spOff">Turn garage mode off</button><button class="btn small primary" type="button" id="spDone">Done</button></div>';
  document.body.appendChild(o); popAt=Date.now();
}
function closeSizePop(force){ const o=$("#sizePop"); if(!o) return; if(!force&&Date.now()-popAt<900) return; o.remove(); }
function setScale(v){ S.ui.gscale=Math.round(v*100)/100; lsSet("ui",S.ui); applyScale(); const l=$("#spVal"); if(l) l.textContent=Math.round(gscale()*100)+"%"; const sv=$("#setScaleVal"); if(sv) sv.textContent=Math.round(gscale()*100)+"%"; }
document.addEventListener("pointerdown",e=>{ const b=e.target.closest("#garageBtn"); if(!b) return;
  lpFired=false; clearTimeout(lpTimer); try{ b.setPointerCapture(e.pointerId); }catch(x){}
  lpHold={id:e.pointerId,x:e.clientX,s:gscale()};
  lpTimer=setTimeout(()=>{ lpFired=true; openSizePop(); popAt=Date.now(); try{navigator.vibrate&&navigator.vibrate(20)}catch(x){} },450); });
document.addEventListener("pointermove",e=>{ // still holding: slide left or right to change the size
  if(!lpHold||e.pointerId!==lpHold.id) return;
  if(!lpFired){ if(Math.abs(e.clientX-lpHold.x)>12){ clearTimeout(lpTimer); lpFired=true; openSizePop(); } else return; }
  const v=lpHold.s+(e.clientX-lpHold.x)/70; setScale(Math.min(GS_MAX,Math.max(GS_MIN,Math.round(v*20)/20))); const r=$("#spRange"); if(r) r.value=Math.round(gscale()*100); popAt=Date.now();
});
["pointerup","pointercancel"].forEach(ev=>document.addEventListener(ev,e=>{ if(lpHold&&e.pointerId===lpHold.id){ clearTimeout(lpTimer); lpHold=null; if(lpFired) popAt=Date.now(); } }));
document.addEventListener("contextmenu",e=>{ if(e.target.closest("#garageBtn")) e.preventDefault(); });
document.addEventListener("keydown",e=>{ if(e.target.id==="garageBtn"&&(e.key==="Enter"||e.key===" ")&&e.repeat){ e.preventDefault(); lpFired=true; if(!$("#sizePop")) openSizePop(); }
  if($("#sizePop")&&e.key==="Escape"){ closeSizePop(true); } },true);
document.addEventListener("input",e=>{ if(e.target.id==="spRange"||e.target.id==="setScale") setScale(+e.target.value/100); });
document.addEventListener("click",e=>{
  if(e.target.closest("#spDone")){ closeSizePop(true); return; }
  if(e.target.closest("#spOff")){ S.ui.garage=false; lsSet("ui",S.ui); applyGarage(); closeSizePop(true); toast("Garage mode off"); return; }
  const pop=$("#sizePop"); if(pop&&!e.target.closest("#sizePop")&&!e.target.closest("#garageBtn")) closeSizePop();
},true);

/* ---------- Rearrangeable sections (Project and Garage) ---------- */
let arranging=false;
function arrangeBtn(){ return '<button class="btn small arrbtn'+(arranging?' primary':'')+'" type="button" id="arrToggle">'+(arranging?'Done':ICON.move+'Rearrange')+'</button>'; }
function cells(key,list){
  list=list.filter(c=>c[2]);
  const ord=(S.ui.order&&S.ui.order[key])||[], pos=id=>{ const i=ord.indexOf(id); return i<0?999:i; };
  const ids=list.map(c=>c[0]);
  list=list.map((c,i)=>[c,i]).sort((a,b)=>(pos(a[0][0])-pos(b[0][0]))||(a[1]-b[1])).map(x=>x[0]);
  return '<div class="cells'+(arranging?' arranging':'')+'" data-cells="'+key+'">'+list.map((c,i)=>'<div class="cell" data-cell="'+c[0]+'">'+
    (arranging?'<div class="arrbar"><span class="grip" aria-hidden="true">⋮⋮</span><span class="nm">'+esc(c[1])+'</span>'+
      '<button class="iconbtn" type="button" data-mv="'+key+'|'+c[0]+'|-1" aria-label="Move '+esc(c[1])+' up"'+(i===0?' disabled':'')+'>'+ICON.upA+'</button>'+
      '<button class="iconbtn" type="button" data-mv="'+key+'|'+c[0]+'|1" aria-label="Move '+esc(c[1])+' down"'+(i===list.length-1?' disabled':'')+'>'+ICON.downA+'</button></div>':'')+
    '<div class="cbody">'+c[2]+'</div></div>').join("")+'</div>';
}
document.addEventListener("click",e=>{
  const t=e.target.closest("#arrToggle,[data-mv]"); if(!t) return;
  if(t.id==="arrToggle"){ arranging=!arranging; render(); if(arranging) toast("Use the arrows to move sections. Tap Done when finished."); return; }
  const [key,id,d]=t.dataset.mv.split("|"); const box=document.querySelector('[data-cells="'+key+'"]'); if(!box) return;
  const cur=[...box.querySelectorAll(":scope > .cell")].map(c=>c.dataset.cell); const i=cur.indexOf(id), j=i+(+d);
  if(j<0||j>=cur.length) return; [cur[i],cur[j]]=[cur[j],cur[i]];
  S.ui.order=S.ui.order||{}; const old=S.ui.order[key]||[]; S.ui.order[key]=cur.concat(old.filter(x=>!cur.includes(x))); lsSet("ui",S.ui);
  const y=window.scrollY; render(); window.scrollTo(0,y); const b=document.querySelector('[data-mv="'+key+'|'+id+'|'+d+'"]'); if(b&&!b.disabled) b.focus({preventScroll:true}); else { const o=document.querySelector('[data-cell="'+id+'"] [data-mv]:not([disabled])'); if(o) o.focus({preventScroll:true}); }
},true);
window.addEventListener("hashchange",()=>{ arranging=false; });

/* ---------- More than one car ---------- */
// The active car's data lives in the usual keys. Every other car is parked in S.fleet.cars[id].
const PER_CAR=["car","tasks","parts","log","steps","maint","ach","fuel","labels","bags"];
const own=base=>(!S.car.id||S.car.id==="main")?base:base+"@"+S.car.id; // photo owner for this car
function carLabelOf(c){ return (c.year?"'"+String(c.year).slice(2)+" ":"")+(MODEL_SHORT[c.model]||"944"); }
function fleetList(){
  const cars=S.fleet.cars||{}, ids=(S.fleet.order||[]).filter(id=>id===S.car.id||cars[id]);
  [S.car.id].concat(Object.keys(cars)).forEach(id=>{ if(!ids.includes(id)) ids.push(id); });
  return ids.map(id=>id===S.car.id?{id,car:S.car,active:true}:{id,car:(cars[id]&&cars[id].car)||{},active:false});
}
function stashActive(){ const snap={}; PER_CAR.forEach(k=>snap[k]=S[k]); S.fleet.cars[S.car.id]=JSON.parse(JSON.stringify(snap)); }
function loadCarData(data){ PER_CAR.forEach(k=>{ S[k]=data&&data[k]!=null?data[k]:JSON.parse(JSON.stringify(DEF[k])); }); normalizeState(); }
function saveFleetAll(){ S.fleet.order=fleetList().map(x=>x.id); PER_CAR.forEach(k=>save(k)); save("fleet"); }
function switchCar(id){
  if(id===S.car.id||!S.fleet.cars[id]) return;
  const data=S.fleet.cars[id]; stashActive(); delete S.fleet.cars[id];
  loadCarData(data); S.car.id=id; S.fleet.prev=null; saveFleetAll();
  current=null; backStack.length=0; render(); window.scrollTo(0,0); toast("Switched to "+(S.car.name||carLabel()));
}
function addCar(){
  const prev=S.car.id; stashActive(); loadCarData(null);
  S.car=Object.assign(JSON.parse(JSON.stringify(DEF.car)),{id:"c"+uidMake(),setup:false});
  S.fleet.prev=prev; saveFleetAll(); current=null; backStack.length=0; render(); window.scrollTo(0,0);
}
function cancelNewCar(){
  const prev=S.fleet.prev; if(!prev||!S.fleet.cars[prev]) return;
  const data=S.fleet.cars[prev]; delete S.fleet.cars[prev]; loadCarData(data); S.car.id=prev; S.fleet.prev=null; saveFleetAll(); render(); window.scrollTo(0,0);
}
function removeCar(id){
  const data=S.fleet.cars[id]; if(!data) return; const nm=(data.car&&data.car.name)||carLabelOf(data.car||{});
  delete S.fleet.cars[id]; saveFleetAll(); const y=window.scrollY; render(); window.scrollTo(0,y);
  let undone=false;
  toast("Removed “"+nm+"”",()=>{ undone=true; S.fleet.cars[id]=data; saveFleetAll(); const y2=window.scrollY; render(); window.scrollTo(0,y2); });
  setTimeout(()=>{ if(undone) return; phAll().then(list=>list.filter(p=>String(p.owner).endsWith("@"+id)).forEach(p=>phDel(p))).catch(()=>{}); },6000);
}
function fleetPanel(){
  const L=fleetList();
  return '<div class="panel"><h3>My cars<small>'+L.length+'</small></h3><ul class="rows">'+L.map(x=>{ const c=x.car;
    return '<li class="row"><div class="main static"><span class="t">'+esc(c.name||carLabelOf(c))+(x.active?' <span class="badge">Showing now</span>':'')+'</span><span class="s"><span>'+esc(c.year||"")+' '+esc(MODEL_NAME[c.model]||"")+'</span>'+(c.miles?'<span>'+num(c.miles)+' mi</span>':'')+(c.vin?'<span class="code">'+esc(c.vin)+'</span>':'')+'</span></div>'+
      (x.active?'':'<button class="btn small" type="button" data-carsw="'+esc(x.id)+'">Switch</button><button class="iconbtn" type="button" data-carrm="'+esc(x.id)+'" aria-label="Remove this car">'+ICON.x+'</button>')+'</li>'; }).join("")+'</ul>'+
    '<div class="pad col bt"><p class="fine">Each car keeps its own jobs, costs, parts, service and fuel logs, options and photos. Saved pages and notes on Clark\'s pages are shared.</p><div><button class="btn" type="button" id="carAdd">'+ICON.plus+'Add another car</button></div></div></div>';
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-carsw],[data-carrm],#carAdd,#setupCancel"); if(!t) return;
  if(t.dataset.carsw){ switchCar(t.dataset.carsw); return; }
  if(t.dataset.carrm){ removeCar(t.dataset.carrm); return; }
  if(t.id==="carAdd"){ addCar(); return; }
  if(t.id==="setupCancel"){ cancelNewCar(); return; }
},true);

/* ---------- VIN ---------- */
const VIN_YEAR={B:1981,C:1982,D:1983,E:1984,F:1985,G:1986,H:1987,J:1988,K:1989,L:1990,M:1991,N:1992,P:1993,R:1994,S:1995};
const VIN_TYPE={"944":"944 (944, 944 S or S2)","951":"944 Turbo (type 951, including the Turbo S)","924":"924S","968":"968"};
function vinCheck(v){
  const tr={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9}, w=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  let s=0; for(let i=0;i<17;i++){ const c=v[i]; s+=(/\d/.test(c)?+c:tr[c]||0)*w[i]; }
  const r=s%11; return r===10?"X":String(r);
}
function decodeVin(raw){
  const v=String(raw||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(!v) return null;
  if(v.length!==17) return {v,err:v.length<17?"A VIN has 17 characters. This one has "+v.length+".":"That's more than 17 characters."};
  if(/[IOQ]/.test(v)) return {v,err:"VINs never use the letters I, O or Q. Check for a 1 or a 0."};
  if(v.slice(0,3)!=="WP0") return {v,err:"Porsche cars start with WP0 (W, P, zero). This one starts with "+v.slice(0,3)+"."};
  const row=v.slice(3,6)==="ZZZ", type=v.slice(6,8)+v[11], year=VIN_YEAR[v[9]]||null;
  const out={v,ok:true,row,type,year,typeName:VIN_TYPE[type]||("Type "+type),serial:v.slice(11),plant:v[10]==="N"?"Neckarsulm, Germany":v[10]==="S"?"Stuttgart-Zuffenhausen, Germany":"Plant code "+v[10]};
  out.body=row?null:({A:"Coupe",C:"Cabriolet"}[v[3]]||null);
  out.check=row?null:(vinCheck(v)===v[8]);
  out.model=type==="951"?"turbo":type==="924"?"924s":type==="944"?null:null;
  return out;
}
function vinRows(d){
  if(!d) return "";
  if(d.err) return '<p class="vinmsg warn">'+esc(d.err)+'</p>';
  const r=[["Maker","Porsche (WP0)"],["Model",d.typeName],["Model year",d.year||"Unknown code "+d.v[9]],["Built in",d.plant],["Market",d.row?"Rest of world (European-style VIN)":"North America"]];
  if(d.body) r.push(["Body",d.body]);
  r.push(["Serial",d.serial]);
  if(d.check!=null) r.push(["Check digit",d.check?"Valid":"Doesn't match. One character is probably mistyped."]);
  return '<dl class="kv">'+r.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd'+(k==="Check digit"&&!d.check?' class="warn"':'')+'>'+esc(v)+'</dd>').join("")+'</dl>';
}
function vinApply(pfx){ // fill year and model from a VIN typed in setup or settings
  const i=$("#"+pfx+"Vin"); if(!i) return; const d=decodeVin(i.value), out=$("#"+pfx+"VinOut");
  if(out) out.innerHTML=d?(d.err?'<span class="warn">'+esc(d.err)+'</span>':esc([d.year,d.typeName].filter(Boolean).join(" · "))+(d.check===false?' <span class="warn">Check digit doesn\'t match.</span>':'')):'';
  if(!d||d.err) return;
  const y=$("#"+pfx+"Year"), m=$("#"+pfx+"Model");
  if(y&&d.year&&YEARS.includes(d.year)) y.value=d.year;
  if(m){ if(d.model==="turbo"&&m.value!=="turbos") m.value="turbo"; else if(d.model) m.value=d.model; else if(d.type==="944"&&!["8v","16v","s2"].includes(m.value)) m.value="8v"; }
}
document.addEventListener("input",e=>{ const m=(e.target.id||"").match(/^(su|st)Vin$/); if(m) vinApply(m[1]); });

/* ---------- Factory options (codes from Clark's BODY-01 Option Codes page) ---------- */
let OPTS=null;
function optKey(c){ c=String(c||"").toUpperCase().replace(/^M\s*/,"").trim(); if(/^\d{1,3}$/.test(c)) c=c.padStart(3,"0"); return c; }
function buildOpts(){
  OPTS=new Map(); const pg=PAGES["shop-manual/body-01.htm"]; if(!pg) return;
  const root=new DOMParser().parseFromString('<div id="r">'+pg.html+'</div>',"text/html").getElementById("r");
  root.querySelectorAll("tr").forEach(tr=>{ const td=tr.querySelectorAll("td"); if(td.length!==2) return;
    const k=optKey(td[0].textContent.replace(/\s+/g,"")), d=td[1].textContent.replace(/\s+/g," ").trim();
    if(!/^[A-Z]?\d{2,3}$/.test(k)||!d) return; OPTS.set(k,(OPTS.has(k)?OPTS.get(k)+" / ":"")+d); });
}
let optQ="";
function viewMyCar(){
  if(!OPTS) buildOpts();
  const c=S.car, d=decodeVin(c.vin), opts=(c.opts||[]).map(optKey);
  const terms=optQ.toLowerCase().split(/\s+/).filter(Boolean);
  const found=terms.length?[...OPTS].filter(([k,v])=>terms.every(t=>(k+" m"+k+" "+v).toLowerCase().includes(t))).slice(0,30):[];
  return cells("mycar",[
    ["id","Car and VIN",'<div class="panel"><h3 class="carname">'+esc(c.name||carLabel())+'</h3><div class="pad col">'+stripHTML(own("car"))+
      '<dl class="kv"><dt>Model</dt><dd>'+esc(c.year+" "+(MODEL_NAME[c.model]||""))+'</dd>'+(c.miles?'<dt>Odometer</dt><dd>'+num(c.miles)+' mi</dd>':'')+(c.paint?'<dt>Paint code</dt><dd>'+esc(c.paint)+'</dd>':'')+(c.interior?'<dt>Interior code</dt><dd>'+esc(c.interior)+'</dd>':'')+'</dl>'+
      (c.vin?'<p class="lbl2">VIN <span class="code">'+esc(String(c.vin).toUpperCase())+'</span></p>'+vinRows(d):'<p class="fine">Add your VIN in <button class="linkchip" type="button" data-tab-go="settings">Settings</button> to decode it. It\'s on the driver\'s side of the dash, seen through the windshield.</p>')+
      (d&&d.ok?'<p class="fine">The VIN gives the model, year and plant. It doesn\'t list trim or packages. Those are on the car\'s option sticker, below.</p>':'')+
      '<div><button class="btn small" type="button" data-tab-go="settings">Edit car details</button></div></div></div>'],
    ["opts","Trim and packages",'<div class="panel"><h3>Trim, packages and options<small>'+opts.length+'</small></h3>'+
      '<div class="pad col bb"><p class="fine">Porsche didn\'t put options in the VIN. They\'re printed as three-digit codes (M030, M220…) on the car\'s option sticker, usually in the Warranty and Maintenance booklet, and often on a second sticker in the rear luggage area. A Porsche dealer can also look up a Certificate of Authenticity from the VIN. Type the codes in and the app names each one from Clark\'s <button class="linkchip" type="button" data-open="shop-manual/body-01.htm">944 Option Codes</button> list.</p>'+
      '<form class="addrow" id="optAdd"><input id="optCodes" type="text" placeholder="Codes, e.g. M030 220 340" aria-label="Option codes" autocomplete="off" autocapitalize="characters"><button class="btn primary" type="submit">'+ICON.plus+'Add</button></form></div>'+
      (opts.length?'<ul class="rows">'+opts.map(k=>'<li class="row"><div class="main static"><span class="t"><span class="code">M'+esc(k)+'</span> '+esc(OPTS.get(k)||"Not in Clark's list. Check the code.")+'</span></div><button class="iconbtn" type="button" data-optrm="'+esc(k)+'" aria-label="Remove M'+esc(k)+'">'+ICON.x+'</button></li>').join("")+'</ul>':'<p class="pad fine">No options added yet.</p>')+
      '<details class="help inpanel"><summary>Don\'t have the sticker? Find options by name</summary><div><div class="search inline"><input id="optq" type="search" placeholder="e.g. sunroof, limited slip, sport seat" value="'+esc(optQ)+'" aria-label="Find an option" autocomplete="off"></div>'+
        (terms.length?(found.length?'<ul class="rows">'+found.map(([k,v])=>'<li class="row"><div class="main static"><span class="t"><span class="code">M'+esc(k)+'</span> '+esc(v)+'</span></div><button class="btn small" type="button" data-optadd="'+esc(k)+'"'+(opts.includes(k)?' disabled':'')+'>'+(opts.includes(k)?'Added':ICON.plus+'Add')+'</button></li>').join("")+'</ul>':'<p class="fine">Nothing matches.</p>'):'<p class="fine">'+OPTS.size+' codes in the list.</p>')+
      '</div></details>'+
      '<div class="pad form bt"><label for="carPaint">Paint code<input id="carPaint" type="text" maxlength="20" placeholder="e.g. L80E" value="'+esc(c.paint||"")+'"></label><label for="carInterior">Interior code<input id="carInterior" type="text" maxlength="20" placeholder="e.g. TL" value="'+esc(c.interior||"")+'"></label></div></div>']
  ]);
}
function addOpts(str){ const add=String(str).split(/[\s,;\/]+/).map(optKey).filter(k=>/^[A-Z]?\d{2,3}$/.test(k)); if(!add.length) return 0;
  const cur=(S.car.opts||[]).map(optKey); let n=0; add.forEach(k=>{ if(!cur.includes(k)){ cur.push(k); n++; } }); S.car.opts=cur; save("car"); return n; }
document.addEventListener("submit",e=>{ if(e.target.id!=="optAdd") return; e.preventDefault(); const i=$("#optCodes"); const n=addOpts(i.value); const y=window.scrollY; render(); window.scrollTo(0,y); toast(n?(n===1?"Option added":n+" options added"):"Type option codes like M030 or 220"); const j=$("#optCodes"); if(j) j.focus({preventScroll:true}); });
document.addEventListener("click",e=>{ const t=e.target.closest("[data-optrm],[data-optadd]"); if(!t) return; const y=window.scrollY;
  if(t.dataset.optrm){ S.car.opts=(S.car.opts||[]).map(optKey).filter(k=>k!==t.dataset.optrm); save("car"); }
  else { addOpts(t.dataset.optadd); }
  render(); window.scrollTo(0,y); const d=document.querySelector('[data-cell="opts"] details'); if(d&&optQ) d.open=true; },true);
document.addEventListener("input",e=>{ if(e.target.id!=="optq") return; optQ=e.target.value; const pos=e.target.selectionStart, y=window.scrollY; render(); window.scrollTo(0,y); const d=document.querySelector('[data-cell="opts"] details'); if(d) d.open=true; const n=$("#optq"); if(n){ n.focus({preventScroll:true}); try{n.setSelectionRange(pos,pos)}catch(x){} } });
document.addEventListener("change",e=>{ const id=e.target.id; if(id!=="carPaint"&&id!=="carInterior") return; S.car[id==="carPaint"?"paint":"interior"]=e.target.value.trim().slice(0,20); save("car"); toast("Saved"); });

/* ---------- Specs card (values from Clark's pages, each linked to its source) ---------- */
const SPECS=[
 ["Engine oil",[
  ["Capacity with filter","About 5.5 L (5.8 US qt), filled to the upper dipstick mark","eng-17"],
  ["Oil filter","Mahle OC 142, or Porsche 944 107 201 90. The taller Mahle OC 75 also fits.","eng-17"],
  ["Drain plug seal ring","26 × 32 mm, part 900 123 049 30","eng-17"]]],
 ["Transaxle",[
  ["Gear oil","Hypoid oil SAE 75W-90, API GL5 (factory spec). Clark likes Redline MTL, Swepco 201 or Mobil 1 75W-90.","trans-06"],
  ["Capacity","About 2.6 L (2.75 US qt)","trans-06"],
  ["Fill and drain plugs","17 mm Allen","trans-06"],
  ["Change interval","Every 60,000 miles (factory)","trans-06"]]],
 ["Brakes and wheels",[
  ["Brake fluid","DOT 4. Don't use DOT 3 or DOT 5. Change it at least once a year.","brake-01"],
  ["Fluid for a full flush","About 1 L (1 US qt)","brake-01"],
  ["Pad thickness","2 mm minimum. Porsche suggests replacing at 2.5 mm.","brake-02"],
  ["Lug nuts","130 Nm (96 ft-lb)","brake-02"],
  ["Rotors, 944 / 944 S / 924S","Front: 20.5 mm new, machine to 19.1 mm, 18.5 mm minimum. Rear: 20 mm new, machine to 19.2 mm, 18.6 mm minimum.","brake-04",["8v","16v","924s"]],
  ["Rotors, 944 S2","Front: 28 mm new, machine to 26.6 mm, 26 mm minimum (32 / 30.6 / 30 mm with option M758). Rear: 24 mm new, machine to 22.6 mm, 22 mm minimum.","brake-04",["s2"]],
  ["Rotors, 1986–1988 944 Turbo","Front: 28 mm new, machine to 26.6 mm, 26 mm minimum. Rear: 24 mm new, machine to 22.6 mm, 22 mm minimum.","brake-04",["turbo"]],
  ["Rotors, 1988.5 Turbo S and 1989 Turbo","Front: 32 mm new, machine to 30.6 mm, 30 mm minimum. Rear: 24 mm new, machine to 22.6 mm, 22 mm minimum.","brake-04",["turbo","turbos"]]]],
 ["Cooling",[
  ["Coolant mix","50/50 water and antifreeze for most climates","cool-03"],
  ["When draining","Have containers for about 7.8 L (2 US gal)","cool-02"]]],
 ["Ignition and idle",[
  ["Spark plug gap","0.7 to 0.8 mm (0.028 to 0.031 in)","eng-18"],
  ["Spark plug torque","25 to 30 Nm (18 to 22 ft-lb)","eng-18"],
  ["Idle speed, 944","USA, Canada and Japan: 900 ± 50 rpm. Europe, Australia and Sweden: 800 +50 rpm.","fuel-08",["8v","924s"]],
  ["Idle speed, 944 Turbo","840 ± 40 rpm","fuel-08",["turbo","turbos"]],
  ["Idle speed, 944 S and S2","Set by the DME. No adjustment needed.","fuel-08",["16v","s2"]],
  ["Oil temperature for idle setting","70 to 90 °C (158 to 194 °F)","fuel-08"]]],
 ["Belts (tension tool 9201)",[
  ["Cam belt","New belt 4.0 ± 0.3. Used belt 2.7 ± 0.3. Check with the crank 10° before TDC.","eng-10"],
  ["Balance shaft belt","Old 15 mm belt 2.7 ± 0.3. New 18 mm belt 3.5 ± 0.5.","eng-10"]]],
 ["Fuel and steering",[
  ["Fuel pressure regulator","8-valve cars 2.5 bar. 16-valve cars 3.8 bar.","fuel-12"],
  ["Power steering fluid","Dexron II or III ATF","steer-01"],
  ["Sealants","Porsche's list (Loctite 574, 270, 221, 262, Dow Corning 730) and where each goes","info-02"]]]
];
let specQ="";
function viewSpecs(){
  const terms=specQ.toLowerCase().split(/\s+/).filter(Boolean), mine=(S.car.specs||[]);
  const match=(...a)=>terms.every(t=>a.join(" ").toLowerCase().includes(t));
  const groups=SPECS.map(([g,rows])=>[g,rows.filter(r=>(!r[3]||r[3].includes(S.car.model)||terms.length)&&match(g,r[0],r[1]))]).filter(([,r])=>r.length);
  const myRows=mine.filter(s=>match(s.n,s.v));
  return cells("specs",[
    ["specs","Specs",'<div class="search inline"><input id="specq" type="search" placeholder="Filter, e.g. oil, rotor, gap" value="'+esc(specQ)+'" aria-label="Filter specs" autocomplete="off"></div>'+
      '<p class="fine">From Clark\'s pages, shown for your '+esc(carLabel())+'. Tap a source to open the page. Tire pressures aren\'t in Clark\'s pages, so check your owner\'s manual.</p>'+
      '<div class="groups">'+groups.map(([g,rows])=>'<div class="panel"><h3>'+esc(g)+'</h3><ul class="rows">'+rows.map(r=>{ const it=itemFor("shop-manual/"+r[2]+".htm");
        return '<li class="row"><div class="main static"><span class="s spk">'+esc(r[0])+'</span><span class="t">'+hl(r[1],terms)+'</span><button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span><span class="code">'+esc(it.code)+'</span> '+esc(it.title)+'</span></button></div></li>'; }).join("")+'</ul></div>').join("")+
      '<div class="panel"><h3>My specs<small>'+mine.length+'</small></h3>'+(myRows.length?'<ul class="rows">'+myRows.map(s=>'<li class="row"><div class="main static"><span class="s spk">'+esc(s.n)+'</span><span class="t">'+esc(s.v)+'</span></div><button class="iconbtn" type="button" data-specrm="'+esc(s.id)+'" aria-label="Delete">'+ICON.x+'</button></li>').join("")+'</ul>':'')+
        '<form class="pad form bt" id="specAdd"><label>What<input id="spN" type="text" maxlength="60" placeholder="e.g. Tire pressure, front" required></label><label>Value<input id="spV" type="text" maxlength="120" placeholder="e.g. 36 psi" required></label><button class="btn primary wide" type="submit">'+ICON.plus+'Add spec</button></form></div>'+
      '</div>'],
    ["conv","Unit converter",convPanel()]
  ]);
}
document.addEventListener("input",e=>{ if(e.target.id!=="specq") return; specQ=e.target.value; const pos=e.target.selectionStart, y=window.scrollY; render(); window.scrollTo(0,y); const n=$("#specq"); if(n){ n.focus({preventScroll:true}); try{n.setSelectionRange(pos,pos)}catch(x){} } });
document.addEventListener("submit",e=>{ if(e.target.id!=="specAdd") return; e.preventDefault(); const n=$("#spN").value.trim(), v=$("#spV").value.trim(); if(!n||!v) return;
  S.car.specs=(S.car.specs||[]).concat({id:uidMake(),n:n.slice(0,60),v:v.slice(0,120)}); save("car"); const y=window.scrollY; render(); window.scrollTo(0,y); toast("Spec added"); });
document.addEventListener("click",e=>{ const t=e.target.closest("[data-specrm]"); if(!t) return; const i=(S.car.specs||[]).findIndex(s=>s.id===t.dataset.specrm); if(i<0) return;
  const [g]=S.car.specs.splice(i,1); save("car"); const y=window.scrollY; render(); window.scrollTo(0,y); toast("Spec deleted",()=>{ S.car.specs.splice(i,0,g); save("car"); render(); }); },true);

/* ---------- Unit converter ---------- */
const CONV=[
 ["Torque",[["Nm",1],["ft-lb",1.3558179],["in-lb",0.1129848],["kgm",9.80665]]],
 ["Length",[["mm",1],["in",25.4]]],
 ["Volume",[["L",1],["US qt",0.946353],["US gal",3.785412],["Imp gal",4.54609]]],
 ["Pressure",[["bar",1],["psi",0.0689476],["kPa",0.01]]],
 ["Temperature",[["°C",1],["°F",1]]],
 ["Distance",[["mi",1.609344],["km",1]]],
 ["Fuel economy",[["mpg (US)",1],["L/100 km",1]]]
];
const fmtN=x=>!isFinite(x)?"":Math.abs(x)>=100?(Math.round(x*10)/10).toString():(Math.round(x*1000)/1000).toString();
function convPanel(){
  return '<div class="panel"><h3>Unit converter</h3><div class="conv">'+CONV.map(([q,us],qi)=>'<div class="cvrow"><span class="cvq">'+q+'</span><div class="cvin">'+us.map(([u],ui)=>'<label><input type="number" inputmode="decimal" step="any" data-cv="'+qi+'|'+ui+'" aria-label="'+esc(q+" in "+u)+'"><span>'+esc(u)+'</span></label>').join("")+'</div></div>').join("")+'</div><p class="pad fine bt">Type in any box. The others in that row update.</p></div>';
}
document.addEventListener("input",e=>{
  const el=e.target; if(!el.dataset||!el.dataset.cv) return;
  const [qi,ui]=el.dataset.cv.split("|").map(Number), [q,us]=CONV[qi], x=parseFloat(el.value);
  document.querySelectorAll('[data-cv^="'+qi+'|"]').forEach(o=>{ const oi=+o.dataset.cv.split("|")[1]; if(oi===ui) return;
    if(!isFinite(x)){ o.value=""; return; }
    let y;
    if(q==="Temperature") y=ui===0?x*9/5+32:(x-32)*5/9;
    else if(q==="Fuel economy") y=x>0?235.2146/x:NaN;
    else y=x*us[ui][1]/us[oi][1];
    o.value=fmtN(y); });
});

/* ---------- Troubleshooting helper (symptoms and causes from Clark's TS-01 to TS-10) ---------- */
let TS=null, fixQ=""; const fixOut=new Set(), fixOpen=new Set();
function buildTS(){
  TS=[]; const dp=new DOMParser();
  for(let n=1;n<=10;n++){
    const k="shop-manual/ts-"+String(n).padStart(2,"0")+".htm", pg=PAGES[k]; if(!pg) continue;
    const root=dp.parseFromString('<div id="r">'+pg.html+'</div>',"text/html").getElementById("r");
    const names={}; root.querySelectorAll('a[data-a]').forEach(a=>{ if(a.dataset.p===k&&!names[a.dataset.a]) names[a.dataset.a]=a.textContent.replace(/\s+/g," ").trim(); });
    const aid=a=>a.id.slice(2).replace(/^#/,"");
    const anchors=[...root.querySelectorAll('a[id^="a-"]')].filter(a=>names[aid(a)]||(a.nextSibling&&a.nextSibling.textContent.trim()));
    const sys={k,name:cleanTitle(pg.h1||pg.t).replace(/^[A-Z]+-\d+,\s*/,"").replace(/^Troubleshooting\s*-\s*/i,""),syms:[]}, byA=new Map();
    root.querySelectorAll("table").forEach(tb=>{
      let a=null; for(const x of anchors){ if(x.compareDocumentPosition(tb)&Node.DOCUMENT_POSITION_FOLLOWING) a=x; else break; }
      const id=a?aid(a):"_";
      let nm=names[id]; if(!nm&&a){ let s=a.nextSibling; while(s&&!s.textContent.trim()) s=s.nextSibling; nm=s?s.textContent.replace(/\s+/g," ").trim().replace(/\.$/,""):""; }
      if(!byA.has(id)){ const sy={id,name:nm||"General",causes:[]}; byA.set(id,sy); sys.syms.push(sy); }
      const sy=byA.get(id);
      tb.querySelectorAll("tr").forEach(tr=>{ const td=[...tr.children]; if(td.length<2) return;
        const txt=td.map(c=>c.textContent.replace(/\s+/g," ").trim());
        if(/^possible causes?$/i.test(txt[0])) return;
        const links=[...new Set([...tr.querySelectorAll("a[data-p]")].map(a=>a.dataset.p).filter(p=>PAGES[p]||p.endsWith(".htm")))];
        sy.causes.push({cause:txt[0].replace(/\s*\d+$/,""),check:td.length>=3?txt[1]:"",links}); });
    });
    sys.syms=sys.syms.filter(s=>s.causes.length&&s.name); TS.push(sys);
  }
}
const MORE_FIX=["eng-15","fuel-16","ign-04","cool-01","elect-19","elect-20","hvac-02","dme-05","body-03"];
function viewFix(){
  if(!TS) buildTS();
  const terms=fixQ.toLowerCase().split(/\s+/).filter(Boolean);
  const sel=TS.find(s=>s.k===S.ui.fixSys)||TS[0]; if(!sel) return '<div class="empty"><strong>Troubleshooting pages aren\'t loaded</strong></div>';
  const list=terms.length?TS.flatMap(s=>s.syms.filter(y=>terms.every(t=>(y.name+" "+s.name+" "+y.causes.map(c=>c.cause).join(" ")).toLowerCase().includes(t))).map(y=>[s,y])):sel.syms.map(y=>[sel,y]);
  const symHTML=([s,y])=>{ const key=s.k+"#"+y.id, out=y.causes.filter((c,i)=>fixOut.has(key+"|"+i)).length;
    return '<details class="panel tqp fixp" data-fixk="'+esc(key)+'"'+(fixOpen.has(key)||list.length===1?' open':'')+'><summary><span>'+(terms.length?'<span class="code">'+esc(s.name)+'</span> ':'')+hl(y.name,terms)+'</span><small>'+(out?out+' of ':'')+y.causes.length+' cause'+(y.causes.length===1?'':'s')+(out?' ruled out':'')+'</small></summary>'+
      '<ol class="causes">'+y.causes.map((c,i)=>{ const o=fixOut.has(key+"|"+i);
        return '<li class="cause'+(o?' out':'')+'"><button class="check" type="button" role="checkbox" aria-checked="'+o+'" data-fixout="'+esc(key+"|"+i)+'" aria-label="Ruled out"><span></span></button><div class="body"><span class="t">'+hl(c.cause,terms)+'</span>'+(c.check?'<span class="s">'+esc(c.check)+'</span>':'')+
          (c.links.length?'<span class="chiprow">'+c.links.map(p=>{ const it=itemFor(p); return '<button class="linkchip" type="button" data-open="'+esc(p)+'">'+ICON.link+'<span>'+(it.code?'<span class="code">'+esc(it.code)+'</span> ':'')+esc(it.title)+'</span></button>'; }).join("")+'</span>':'')+'</div></li>'; }).join("")+'</ol>'+
      '<p class="pad fine bt">In the order Clark lists them. Tick each cause as you rule it out. <button class="linkchip" type="button" data-open="'+esc(s.k)+'">Open '+esc(s.name)+' troubleshooting</button></p></details>'; };
  return '<p class="lede">Pick a symptom to see its likely causes, what to check, and the procedure for each fix. From Clark\'s troubleshooting guides.</p>'+
    '<div class="search inline"><input id="fixq" type="search" placeholder="Describe it, e.g. hot start, squeal, pulls" value="'+esc(fixQ)+'" aria-label="Search symptoms" autocomplete="off"></div>'+
    (terms.length?'':'<div class="chips" role="toolbar" aria-label="Systems">'+TS.map(s=>'<button class="chip" type="button" data-fixsys="'+esc(s.k)+'" aria-pressed="'+(s===sel)+'">'+esc(s.name.replace(/\s*\(.*\)/,"").replace(/^Heating, Ventilation, and Air Conditioning$/,"Heating and A/C"))+'<span class="n">'+s.syms.length+'</span></button>').join("")+'</div>')+
    (list.length?'<div class="groups">'+list.map(symHTML).join("")+'</div>':'<div class="empty"><strong>No symptom matches “'+esc(fixQ)+'”</strong>Try one word, like “start”, “noise”, “leak” or “pedal”.</div>')+
    '<div class="panel"><h3>More troubleshooting in the manual</h3><ul class="rows">'+MORE_FIX.map(c=>rowHTML(itemFor("shop-manual/"+c+".htm"),{})).join("")+'</ul></div>';
}
document.addEventListener("toggle",e=>{ const d=e.target; if(d.dataset&&d.dataset.fixk){ if(d.open) fixOpen.add(d.dataset.fixk); else fixOpen.delete(d.dataset.fixk); } },true);
document.addEventListener("click",e=>{ const t=e.target.closest("[data-fixsys],[data-fixout]"); if(!t) return; const y=window.scrollY;
  if(t.dataset.fixsys){ S.ui.fixSys=t.dataset.fixsys; lsSet("ui",S.ui); render(); return; }
  const k=t.dataset.fixout; if(fixOut.has(k)) fixOut.delete(k); else fixOut.add(k); render(); window.scrollTo(0,y); const b=document.querySelector('[data-fixout="'+CSS.escape(k)+'"]'); if(b) b.focus({preventScroll:true}); },true);
document.addEventListener("input",e=>{ if(e.target.id!=="fixq") return; fixQ=e.target.value; const pos=e.target.selectionStart; render(); const n=$("#fixq"); if(n){ n.focus(); try{n.setSelectionRange(pos,pos)}catch(x){} } });

/* ---------- Tools each job needs (from the Tools list on each procedure) ---------- */
const toolsCache=new Map();
function toolsFor(key){
  if(toolsCache.has(key)) return toolsCache.get(key);
  let out=[]; const pg=PAGES[key];
  if(pg&&/\btools?\b/i.test(pg.text)){
    const root=new DOMParser().parseFromString('<div id="r">'+pg.html+'</div>',"text/html").getElementById("r");
    const head=[...root.querySelectorAll("b,u,strong,h3,h4")].find(b=>/^\s*(special\s+)?tools?(\s+(needed|required))?\s*:?\s*$/i.test(b.textContent));
    if(head){
      const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT); w.currentNode=head; let n;
      while((n=w.nextNode())){
        if(head.contains(n)) continue;
        if(n.tagName==="UL"){ out=[...n.querySelectorAll(":scope > li")].map(li=>ownText(li)).filter(Boolean); break; }
        if(n.tagName==="OL"||n.tagName==="TABLE") break;
        if(/^(B|U|STRONG|H3|H4)$/.test(n.tagName)&&n.textContent.trim().length>2&&!/^\s*(special\s+)?tools?/i.test(n.textContent)) break;
      }
    }
  }
  toolsCache.set(key,out); return out;
}
const toolNorm=t=>t.toLowerCase().replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim();
function toolsBox(key){
  const L=toolsFor(key); if(!L.length) return "";
  const have=new Set(S.steps["tools|"+key]||[]);
  return '<details class="panel tqp toolsbox"'+(have.size&&have.size<L.length?' open':'')+'><summary><span>'+ICON.wrench+' What you\'ll need</span><small>'+(have.size?have.size+' of ':'')+L.length+' item'+(L.length===1?'':'s')+(have.size?' ready':'')+'</small></summary><ul class="tlist">'+
    L.map((t,i)=>'<li><label class="tick"><input type="checkbox" data-tool="'+i+'"'+(have.has(i)?' checked':'')+'> '+esc(t)+'</label></li>').join("")+'</ul><p class="pad fine bt">Tick each one as you set it out. From the Tools list on this page.</p></details>';
}
document.addEventListener("change",e=>{ const el=e.target; if(!el.dataset||el.dataset.tool==null||!current) return;
  const k="tools|"+current.key, s=new Set(S.steps[k]||[]), i=+el.dataset.tool; if(el.checked) s.add(i); else s.delete(i);
  if(s.size) S.steps[k]=[...s].sort((a,b)=>a-b); else delete S.steps[k]; save("steps");
  const sm=el.closest("details").querySelector("summary small"), L=toolsFor(current.key).length; if(sm) sm.textContent=(s.size?s.size+" of ":"")+L+" item"+(L===1?"":"s")+(s.size?" ready":""); });
function projectToolsPanel(){
  const open=S.tasks.filter(t=>!t.done&&t.k&&PAGES[t.k]), m=new Map();
  open.forEach(t=>toolsFor(t.k).forEach(x=>{ const n=toolNorm(x); if(!n) return; if(!m.has(n)) m.set(n,{name:x,jobs:new Set()}); m.get(n).jobs.add(t.k); }));
  if(!m.size) return "";
  const have=new Set(S.steps["@tools"]||[]), L=[...m].sort((a,b)=>b[1].jobs.size-a[1].jobs.size||a[0].localeCompare(b[0]));
  return '<details class="panel tqp"><summary><span>Tools for your to-do jobs</span><small>'+L.length+'</small></summary><p class="pad fine bb">Everything the procedures for your open jobs list under Tools, most-used first. Tick what you already have.</p><ul class="rows">'+
    L.map(([n,v])=>'<li class="row"><label class="main static tick"><input type="checkbox" data-ptool="'+esc(n)+'"'+(have.has(n)?' checked':'')+'><span class="t">'+esc(v.name)+'</span><span class="s">'+[...v.jobs].map(k=>'<span class="code">'+esc(itemFor(k).code)+'</span>').join(" ")+'</span></label></li>').join("")+'</ul></details>';
}
document.addEventListener("change",e=>{ const el=e.target; if(!el.dataset||el.dataset.ptool==null) return; const s=new Set(S.steps["@tools"]||[]); if(el.checked) s.add(el.dataset.ptool); else s.delete(el.dataset.ptool); if(s.size) S.steps["@tools"]=[...s]; else delete S.steps["@tools"]; save("steps"); });

/* ---------- Fuel log ---------- */
function fuelStats(){
  const F=S.fuel.filter(f=>f.miles!=null&&+f.gal>0).slice().sort((a,b)=>a.miles-b.miles||(a.date||"").localeCompare(b.date||""));
  const mpg=new Map(); let prev=null, gal=0, totMi=0, totGal=0;
  F.forEach(f=>{ if(prev){ gal+=+f.gal; if(f.full!==false){ const mi=f.miles-prev.miles; if(mi>0&&gal>0){ mpg.set(f.id,mi/gal); totMi+=mi; totGal+=gal; } prev=f; gal=0; } } else if(f.full!==false){ prev=f; gal=0; } });
  const vals=F.filter(f=>mpg.has(f.id)).map(f=>mpg.get(f.id)), cost=S.fuel.reduce((a,f)=>a+(+f.cost||0),0), gals=S.fuel.reduce((a,f)=>a+(+f.gal||0),0);
  const last=vals.length?vals[vals.length-1]:null, before=vals.slice(0,-1), avgBefore=before.length?before.reduce((a,b)=>a+b,0)/before.length:null;
  const span=F.length>1?F[F.length-1].miles-F[0].miles:0;
  return {mpg,avg:totGal?totMi/totGal:null,last,drop:last&&avgBefore&&before.length>=2&&last<avgBefore*0.85?Math.round((1-last/avgBefore)*100):0,cost,gals,perMile:span>0&&cost?cost/span:null};
}
function viewFuel(){
  const st=fuelStats(), E=S.fuel.slice().sort((a,b)=>(b.miles||0)-(a.miles||0)||(b.date||"").localeCompare(a.date||""));
  const f1=x=>x==null?"–":(Math.round(x*10)/10).toString();
  return cells("fuel",[
    ["stats","Mileage",'<div class="panel"><h3>Fuel economy</h3><div class="pad"><div class="money"><div><span class="lbl">Last tank</span><span class="amt">'+f1(st.last)+'<small> mpg</small></span></div><div><span class="lbl">Average</span><span class="amt muted">'+f1(st.avg)+'<small> mpg</small></span></div><div><span class="lbl">Fuel cost per mile</span><span class="amt muted">'+(st.perMile?"$"+st.perMile.toFixed(2):"–")+'</span></div></div>'+
      (st.drop?'<div class="fit no">Your last tank was '+st.drop+'% below your average. That can be a sticking brake, low tire pressure, a vacuum leak or a failing oxygen or temperature sensor. <button class="linkchip" type="button" data-gogarage="fix">Troubleshoot</button></div>':'')+
      '<p class="fine">MPG is worked out between full fill-ups, in US gallons. Spent on fuel: '+money(st.cost)+' for '+f1(st.gals)+' gal.</p></div></div>'],
    ["add","Add a fill-up",'<form class="panel pform" id="addFuel"><h3>Add a fill-up</h3><div class="form">'+
      '<label>Date<input id="fDate" type="date" value="'+esc(today())+'" required></label>'+
      '<label>Odometer<input id="fMiles" type="number" inputmode="numeric" min="0" step="1" placeholder="miles" required></label>'+
      '<label>Gallons<input id="fGal" type="number" inputmode="decimal" min="0" step="0.001" placeholder="e.g. 14.2" required></label>'+
      '<label>Total cost<input id="fCost" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00"></label>'+
      '<label class="tick wide"><input type="checkbox" id="fFull" checked> Filled the tank to full</label>'+
      '<label class="wide">Note<input id="fNote" type="text" maxlength="120" placeholder="e.g. 93 octane, mostly highway"></label>'+
      '<button class="btn primary wide" type="submit">'+ICON.plus+'Add fill-up</button></div></form>'],
    ["hist","Fill-ups",'<div class="panel"><h3>Fill-ups<small>'+E.length+'</small></h3>'+(E.length?'<ul class="rows">'+E.map(f=>'<li class="task"><div class="body" style="padding-left:10px"><span class="t">'+(st.mpg.has(f.id)?'<b>'+f1(st.mpg.get(f.id))+' mpg</b> · ':'')+f1(+f.gal)+' gal'+(f.cost?' · '+money(+f.cost):'')+(f.full===false?' · partial':'')+'</span><span class="s"><span class="code">'+esc(fmtDate(f.date))+'</span>'+(f.miles!=null?'<span>'+num(f.miles)+' mi</span>':'')+(f.cost&&f.gal?'<span>$'+(f.cost/f.gal).toFixed(2)+'/gal</span>':'')+(f.note?'<span>'+esc(f.note)+'</span>':'')+'</span></div><button class="iconbtn" type="button" data-fdel="'+esc(f.id)+'" aria-label="Delete fill-up">'+ICON.x+'</button></li>').join("")+'</ul>':'<p class="pad fine">No fill-ups yet. Log two full tanks to see your MPG.</p>')+'</div>']
  ]);
}
document.addEventListener("submit",e=>{ if(e.target.id!=="addFuel") return; e.preventDefault();
  const miles=Math.max(0,parseInt($("#fMiles").value,10)||0), gal=Math.max(0,+$("#fGal").value||0); if(!gal) return;
  S.fuel.push({id:uidMake(),date:$("#fDate").value||today(),miles,gal:Math.round(gal*1000)/1000,cost:$("#fCost").value===""?null:Math.max(0,+$("#fCost").value),full:$("#fFull").checked,note:$("#fNote").value.trim().slice(0,120),at:Date.now()});
  if(miles>(+S.car.miles||0)){ S.car.miles=miles; save("car"); }
  save("fuel"); render(); const st=fuelStats(), f=S.fuel[S.fuel.length-1]; toast(st.mpg.has(f.id)?"Logged: "+(Math.round(st.mpg.get(f.id)*10)/10)+" mpg":"Fill-up logged"); });
document.addEventListener("click",e=>{ const t=e.target.closest("[data-fdel]"); if(!t) return; const i=S.fuel.findIndex(x=>x.id===t.dataset.fdel); if(i<0) return;
  const [g]=S.fuel.splice(i,1); save("fuel"); const y=window.scrollY; render(); window.scrollTo(0,y); toast("Fill-up deleted",()=>{ S.fuel.splice(i,0,g); save("fuel"); render(); }); },true);

/* ---------- Build report: one page to print, save as PDF, or keep as a file ---------- */
async function photoData(owner,max,n){
  const out=[]; try{ for(const p of (await phList(owner)).slice(0,n)){ try{ const b=await shrinkPhoto(p.blob,max,0.72); out.push({u:"data:image/jpeg;base64,"+await b64(b),note:p.note||""}); }catch(e){} } }catch(e){} return out;
}
async function buildReport(withPhotos){
  const c=S.car, d=decodeVin(c.vin), jm=jobMoney(); if(!OPTS) buildOpts();
  const H=s=>esc(s), done=S.tasks.filter(t=>t.done).sort((a,b)=>(a.doneAt||0)-(b.doneAt||0)), open=S.tasks.filter(t=>!t.done);
  const imgs=a=>a.length?'<div class="ph">'+a.map(x=>'<figure><img src="'+x.u+'" alt="">'+(x.note?'<figcaption>'+H(x.note)+'</figcaption>':'')+'</figure>').join("")+'</div>':'';
  const carPh=withPhotos?await photoData(own("car"),1000,2):[];
  let jobs="";
  for(const t of done){
    let ph="";
    if(withPhotos){ const tp=await photoData("t:"+t.id,700,2); let b=[],a=[]; if(t.k){ b=await photoData(own("wp:"+t.k+":before"),700,2); a=await photoData(own("wp:"+t.k+":after"),700,2); }
      ph=(b.length||a.length?'<div class="ba">'+(b.length?'<div><b>Before</b>'+imgs(b)+'</div>':'')+(a.length?'<div><b>After</b>'+imgs(a)+'</div>':'')+'</div>':'')+imgs(tp); }
    const it=t.k&&itemFor(t.k);
    jobs+='<tr><td>'+H(t.doneAt?new Date(t.doneAt).toLocaleDateString():"")+'</td><td><b>'+H(t.text)+'</b>'+(it&&it.code?' <span class="code">'+H(it.code)+'</span>':'')+ph+'</td><td class="n">'+(t.cost?H(money(+t.cost)):"")+'</td></tr>';
  }
  const log=S.log.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  const bought=S.parts.filter(p=>p.bought), fs=fuelStats();
  const css='body{font:14px/1.45 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#16181d;background:#fff;max-width:820px;margin:0 auto;padding:28px 20px}h1{font-size:28px;margin:0}h2{font-size:17px;margin:26px 0 8px;padding-bottom:4px;border-bottom:2px solid #c8102e}.sub{color:#555;margin:2px 0 14px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:6px 6px;text-align:left;vertical-align:top}th{font-size:12px;color:#555;text-transform:uppercase;letter-spacing:.04em}.n{text-align:right;white-space:nowrap}.code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#555}.kv{display:grid;grid-template-columns:max-content 1fr;gap:3px 14px;margin:0}.kv dt{color:#555}.kv dd{margin:0}.ph{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.ph figure{margin:0;width:150px}.ph img{width:150px;height:110px;object-fit:cover;border-radius:4px;display:block}.ph figcaption{font-size:11.5px;color:#444;margin-top:3px}.hero img{width:100%;max-height:360px;object-fit:cover;border-radius:6px;margin:6px 0 10px}.hero{display:grid;gap:8px}.ba{display:flex;gap:16px;flex-wrap:wrap;margin-top:6px}.ba b{font-size:12px;color:#555}.tot{display:flex;gap:28px;flex-wrap:wrap;margin:6px 0}.tot div b{display:block;font-size:22px}.foot{margin-top:30px;color:#777;font-size:12px}@media print{body{padding:0}h2{break-after:avoid}tr,.ph{break-inside:avoid}}';
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+H((c.name||carLabel())+" build report")+'</title><style>'+css+'</style></head><body>'+
    '<h1>'+H(c.name||(c.year+" "+(MODEL_NAME[c.model]||"944")))+'</h1><p class="sub">'+H(c.year+" "+(MODEL_NAME[c.model]||""))+(c.miles?" · "+num(c.miles)+" miles":"")+' · Report made '+H(new Date().toLocaleDateString())+'</p>'+
    (carPh.length?'<div class="hero">'+carPh.map(x=>'<img src="'+x.u+'" alt="">').join("")+'</div>':'')+
    '<dl class="kv">'+(c.vin?'<dt>VIN</dt><dd class="code">'+H(String(c.vin).toUpperCase())+'</dd>':'')+(d&&d.ok?'<dt>Built</dt><dd>'+H((d.year||"")+", "+d.plant)+'</dd>':'')+(c.paint?'<dt>Paint code</dt><dd>'+H(c.paint)+'</dd>':'')+(c.interior?'<dt>Interior code</dt><dd>'+H(c.interior)+'</dd>':'')+'</dl>'+
    ((c.opts||[]).length?'<h2>Factory options</h2><table>'+(c.opts||[]).map(optKey).map(k=>'<tr><td class="code">M'+H(k)+'</td><td>'+H(OPTS.get(k)||"")+'</td></tr>').join("")+'</table>':'')+
    '<h2>Summary</h2><div class="tot"><div>Jobs finished<b>'+done.length+'</b></div><div>Spent on finished jobs<b>'+H(money(jm.spent))+'</b></div><div>Service log entries<b>'+S.log.length+'</b></div>'+(fs.avg?'<div>Average fuel economy<b>'+(Math.round(fs.avg*10)/10)+' mpg</b></div>':'')+'</div>'+
    (done.length?'<h2>Work done</h2><table><tr><th>Date</th><th>Job</th><th class="n">Cost</th></tr>'+jobs+'</table>':'')+
    (log.length?'<h2>Service log</h2><table><tr><th>Date</th><th>Miles</th><th>Work</th><th class="n">Cost</th></tr>'+log.map(l=>'<tr><td>'+H(fmtDate(l.date))+'</td><td>'+(l.miles?num(l.miles):"")+'</td><td>'+H(l.what)+'</td><td class="n">'+(l.cost?H(money(+l.cost)):"")+'</td></tr>').join("")+'</table>':'')+
    (bought.length?'<h2>Parts installed or bought</h2><table><tr><th>Part</th><th>Part number</th><th class="n">Qty</th><th class="n">Price</th></tr>'+bought.map(p=>'<tr><td>'+H(p.name)+'</td><td class="code">'+H(p.pn||"")+'</td><td class="n">'+(p.qty||1)+'</td><td class="n">'+(p.price!==""&&p.price!=null?H(money(+p.price)):"")+'</td></tr>').join("")+'</table>':'')+
    (open.length?'<h2>Still planned</h2><table>'+open.map(t=>'<tr><td>'+H(t.text)+'</td><td class="n">'+(t.cost?H(money(+t.cost))+" est.":"")+'</td></tr>').join("")+'</table>':'')+
    '<p class="foot">Made with 944 Shop Companion, built on Clark\'s Garage (clarks-garage.com) by the late Clark Fletcher.</p></body></html>';
}
async function openReport(){
  toast("Making your report…");
  let html; try{ html=await buildReport(true); }catch(e){ toast("Couldn't make the report"); return; }
  const o=document.createElement("div"); o.className="sheet rsheet"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Build report");
  const canPrint=(IN_APP&&window.ShopApp&&window.ShopApp.printHtml)||!IN_ARTIFACT;
  o.innerHTML='<div class="card"><div class="shead"><div><p class="eyebrow">Build report</p><h3>'+esc(S.car.name||carLabel())+'</h3></div><button class="iconbtn" type="button" data-sclose aria-label="Close">'+ICON.x+'</button></div>'+
    '<iframe class="rframe" title="Report preview"></iframe>'+
    '<div class="row-actions sfoot">'+(canPrint?'<button class="btn primary" type="button" id="rptPrint">Print or save as PDF</button>':'')+'<button class="btn'+(canPrint?'':' primary')+'" type="button" id="rptSave">'+ICON.down+'Save report file</button><button class="btn" type="button" data-sclose>Close</button></div>'+
    (canPrint?'':'<p class="fine">To make a PDF, save the file, open it in a browser and print it.</p>')+'</div>';
  document.body.appendChild(o); document.body.style.overflow="hidden";
  const fr=o.querySelector("iframe"); fr.srcdoc=html;
  const close=()=>{ o.remove(); document.body.style.overflow=""; };
  o.addEventListener("click",e=>{ if(e.target===o||e.target.closest("[data-sclose]")) close(); });
  o.addEventListener("keydown",e=>{ if(e.key==="Escape"||(IS_TV&&e.key==="Backspace")){ e.preventDefault(); close(); } });
  const name=((S.car.name||"944")+" build report "+today()).replace(/[^\w\- ]+/g,"").replace(/\s+/g,"-")+".html";
  const pb=o.querySelector("#rptPrint"); if(pb) pb.onclick=()=>{ if(IN_APP&&window.ShopApp&&window.ShopApp.printHtml){ window.ShopApp.printHtml(name.replace(/\.html$/,""),html); return; } try{ fr.contentWindow.focus(); fr.contentWindow.print(); }catch(e){ toast("Printing isn't available here. Save the file instead."); } };
  o.querySelector("#rptSave").onclick=async()=>{
    if(IN_APP&&window.ShopApp&&window.ShopApp.saveFile){ window.ShopApp.saveFile(name,"text/html",html); return; }
    if(IN_ARTIFACT){ try{ const dl=await window.claude.use("downloads"); if(dl){ await dl.save({filename:name,data:html}); toast("Report saved"); return; } }catch(e){ if(e&&e.code==="declined") return; toast("Couldn't save the file here"); return; } }
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([html],{type:"text/html"})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },2000); toast("Report saved to Downloads"); };
  setTimeout(()=>{ const b=o.querySelector("#rptPrint,#rptSave"); if(b) b.focus({preventScroll:true}); },60);
}
function reportPanel(){
  return '<div class="panel"><h3>Build report</h3><div class="pad col"><p class="fine">One page with your car, VIN and factory options, every finished job with its cost and before and after photos, the service log, parts and fuel economy. Print it, save it as a PDF, or keep the file with the car\'s records.</p><div><button class="btn" type="button" id="rptOpen">'+ICON.note+'Make build report</button></div></div></div>';
}
document.addEventListener("click",e=>{ if(e.target.closest("#rptOpen")) openReport(); },true);

/* ---------- Navigation ---------- */
/* ---------- Labels and bags (brought over from Wrench, Corey 2026-12-08) ----------
   Bag-and-tag labels for procedure steps and whole jobs, plus your own labels (harness plugs, parts on the shelf).
   Every label has a short code (WP-04). Typing the code in search, or scanning its QR, jumps back to that step.
   Outputs: sticker sheet (normal printer), label printer as a printer, images for the label maker's phone app, or just the code for a marker.
   Every step label is also a bag: what's in it, where it's stored, photos, off the car / back on. Ticking the install step
   that puts it back (matched by the part words in the steps) marks it back on. Labels and bags are kept per car. */
const LB_SHEETS={
  "5160":{name:"Avery 5160 / 8160 · 30 per sheet",w:2.625,h:1,cols:3,rows:10,top:0.5,left:0.1875,gx:0.125,gy:0},
  "5163":{name:"Avery 5163 / 8163 · 10 per sheet",w:4,h:2,cols:2,rows:5,top:0.5,left:0.15625,gx:0.1875,gy:0},
  "plain":{name:"Plain paper · cut out and tape on",w:3.5,h:1.25,cols:2,rows:7,top:0.6,left:0.6,gx:0.3,gy:0.15,cut:true}
};
const LB_TAPES={
  "tze6":{name:"6 mm tape",mm:6},"tze9":{name:"9 mm tape",mm:9},"tze12":{name:"12 mm tape",mm:12},"tze18":{name:"18 mm tape",mm:18},
  "hse58":{name:"5.8 mm heat shrink tube",mm:5.8,tube:true},"hse88":{name:"8.8 mm heat shrink tube",mm:8.8,tube:true},
  "hse117":{name:"11.7 mm heat shrink tube",mm:11.7,tube:true},"hse177":{name:"17.7 mm heat shrink tube",mm:17.7,tube:true}
};
const LB_STOP=new Set("a an and the of to for with on in replace replacing replacement remove removing removal install installing installation inspect inspection check checking adjust adjusting adjustment overhaul test testing disassembly assembly reassembly procedure procedures repair information general 944 porsche".split(" "));
const LB_HOME="https://cfinz.github.io/944-shop-companion/";   // a scanned QR opens the web app at #l=CODE
const ICON_TAG='<svg viewBox="0 0 24 24"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>';
const lbStore=()=>{ const L=S.labels; L.codes=L.codes||{}; L.pre=L.pre||{}; L.n=L.n||0; return L; };
const lbQ=()=>(S.ui.lq=Array.isArray(S.ui.lq)?S.ui.lq:[]);
const lbSaveQ=()=>lsSet("ui",S.ui);
let LB=null, qrLib=null;

/* a procedure page as a job: its title and the text of each numbered step (same order as the ticks) */
const stepCache=new Map();
function stepTextOf(li){ const c=li.cloneNode(true); c.querySelectorAll("ol,ul,table,button,.lbx").forEach(n=>n.remove()); return c.textContent.replace(/\s+/g," ").trim(); }
function pageTitle(key){ const pg=PAGES[key]; return pg?cleanTitle(pg.h1||pg.t).replace(/^[A-Z]+-\d+,\s*/,""):itemFor(key).title; }
function jobOf(key){
  if(!key||!PAGES[key]) return null;
  if(!stepCache.has(key)){ const d=new DOMParser().parseFromString('<article id="doc">'+PAGES[key].html+'</article>',"text/html"); stepCache.set(key,[...d.querySelectorAll("#doc ol > li")].map(stepTextOf)); }
  return {key,title:pageTitle(key),code:itemFor(key).code,steps:stepCache.get(key)};
}

/* job prefix: initials of the words that matter, "Water Pump Replacement" -> WP; kept unique per car */
function lbPrefix(p){
  const L=lbStore(); if(L.pre[p.key]) return L.pre[p.key];
  const words=p.title.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(w=>w&&!LB_STOP.has(w.toLowerCase()));
  const base=(words.length>=2?words.slice(0,3).map(w=>w[0]).join(""):(words[0]||p.title||"JOB").slice(0,3)).toUpperCase().replace(/[^A-Z0-9]/g,"")||"J";
  const taken=new Set(Object.values(L.pre)); let pre=base, n=2;
  while(taken.has(pre)||/^T\d+$/.test(pre)) pre=base+(n++);
  L.pre[p.key]=pre; return pre;
}
function lbForStep(p,i){
  const code=lbPrefix(p)+"-"+String(i+1).padStart(2,"0"), L=lbStore();
  L.codes[code]={k:"step",ref:p.key,step:i,at:Date.now()};
  bagEnsure(code,p.key,i,p.steps[i]||""); save("labels");
  return {code,t:p.title,s:"Step "+(i+1)+": "+(p.steps[i]||""),kind:"bag"};
}
function lbForJob(p){
  const code=lbPrefix(p), L=lbStore();
  L.codes[code]={k:"job",ref:p.key,at:Date.now()};
  bagEnsure(code,p.key,null,p.title); save("labels");
  return {code,t:p.title,s:[p.code,S.car.name||carLabel()].filter(Boolean).join(" · "),kind:"bag"};
}
/* your own label: T1, T2… for anything that isn't a step (harness plugs, vacuum lines, parts on the shelf) */
function lbForOwn(t,s,bag){
  const L=lbStore(); L.n++; const code="T"+L.n;
  L.codes[code]={k:"own",t,s,at:Date.now()}; if(bag) bagEnsure(code,null,null,t); save("labels");
  return {code,t,s,kind:bag?"bag":"own"};
}
function lbAdd(list){
  const q=lbQ(); for(const L of list) if(!q.some(x=>x.code===L.code&&x.s===L.s)) q.push(L);
  lbSaveQ(); lbOpen();
}
function lbOpen(){
  LB={out:S.ui.lbOut||"sheet",tape:LB_TAPES[S.ui.lbTape]?S.ui.lbTape:"tze12",sheet:LB_SHEETS[S.ui.lbSheet]?S.ui.lbSheet:"5160",qr:S.ui.lbQr!==false};
  lbRender(); lbLoadQR().then(()=>LB&&lbRender());
  if(document.fonts&&document.fonts.load) Promise.all(["800 20px Archivo","700 20px Archivo","500 20px Archivo"].map(f=>document.fonts.load(f))).then(()=>{ if(LB&&LB.out==="share") lbPreview(); }).catch(()=>{});
}
function lbClose(){ LB=null; const el=$("#lbm"); if(el) el.remove(); if(!$("#bagm")) document.body.style.overflow=""; const y=window.scrollY; render(); window.scrollTo(0,y); }

/* ---------- QR (qrcode-generator, MIT, bundled in vendor/ and loaded only when needed) ---------- */
async function lbLoadQR(){
  if(qrLib||typeof qrcode==="function"){ qrLib=qrLib||qrcode; return qrLib; }
  if(qrLib===false) return null;
  try{
    await new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="vendor/qrcode.js"; s.onload=ok; s.onerror=no; document.head.appendChild(s); setTimeout(no,6000); });
    qrLib=typeof qrcode==="function"?qrcode:false;
  }catch(e){ qrLib=typeof qrcode==="function"?qrcode:false; }
  return qrLib||null;
}
function lbQRDraw(ctx,text,x,y,size){
  if(!qrLib) return false;
  try{ const q=qrLib(0,"M"); q.addData(text); q.make(); const n=q.getModuleCount(), cell=size/(n+2);
    ctx.fillStyle="#000"; for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) ctx.fillRect(Math.floor(x+(c+1)*cell),Math.floor(y+(r+1)*cell),Math.ceil(cell),Math.ceil(cell));
    return true; }catch(e){ return false; }
}

/* ---------- drawing ---------- */
function lbFit(ctx,txt,maxW,px,weight){
  let s=px; ctx.font=(weight||600)+" "+s+"px Archivo, Arial, sans-serif";
  while(s>8&&ctx.measureText(txt).width>maxW){ s-=1; ctx.font=(weight||600)+" "+s+"px Archivo, Arial, sans-serif"; }
  if(ctx.measureText(txt).width>maxW){ let t=txt; while(t.length>3&&ctx.measureText(t+"…").width>maxW) t=t.slice(0,-1); return t+"…"; }
  return txt;
}
function lbWrap(ctx,txt,maxW,lines){
  const words=String(txt).split(/\s+/), out=[]; let cur="";
  for(const w of words){ const t=cur?cur+" "+w:w; if(ctx.measureText(t).width<=maxW||!cur) cur=t; else { out.push(cur); cur=w; } }
  if(cur) out.push(cur);
  if(out.length>lines){ const keep=out.slice(0,lines); let last=keep[lines-1]; while(last.length>3&&ctx.measureText(last+"…").width>maxW) last=last.slice(0,-1); keep[lines-1]=last+"…"; return keep; }
  return out;
}
/* a card label (sheet cell or wide tape): QR on the left, code big, title, one line of detail */
function lbCard(L,W,H,qr){
  const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const ctx=cv.getContext("2d");
  ctx.fillStyle="#fff"; ctx.fillRect(0,0,W,H); ctx.fillStyle="#000"; ctx.textBaseline="alphabetic";
  const pad=Math.round(H*0.08); let x=pad;
  if(qr&&H>=70&&lbQRDraw(ctx,LB_HOME+"#l="+encodeURIComponent(L.code),pad*0.5,pad*0.5,H-pad)) x=H;
  const tw=W-x-pad;
  const code=lbFit(ctx,L.code,tw,Math.round(H*0.34),800); ctx.fillText(code,x,pad+H*0.29);
  ctx.fillText(lbFit(ctx,L.t,tw,Math.round(H*0.17),700),x,pad+H*0.52);
  ctx.font="500 "+Math.round(H*0.13)+"px Archivo, Arial, sans-serif";
  lbWrap(ctx,L.s||"",tw,2).forEach((ln,i)=>ctx.fillText(ln,x,pad+H*0.70+i*H*0.15));
  return cv;
}
/* a strip label (narrow tape or heat shrink): one line, printed twice on a tube so it reads from either side */
function lbStrip(L,H,tube){
  const cv=document.createElement("canvas"), ctx=cv.getContext("2d"), fs=Math.round(H*0.62);
  const txt=L.code+"  "+(L.kind==="own"&&L.s?L.t+" "+L.s:L.t);
  ctx.font="700 "+fs+"px Archivo, Arial, sans-serif"; const tw=Math.min(ctx.measureText(txt).width,H*24), gap=H*1.2, pad=H*0.5;
  const W=Math.ceil(pad*2+(tube?tw*2+gap:tw)); cv.width=W; cv.height=H;
  ctx.fillStyle="#fff"; ctx.fillRect(0,0,W,H); ctx.fillStyle="#000"; ctx.textBaseline="middle";
  const t=lbFit(ctx,txt,tw,fs,700); ctx.fillText(t,pad,H/2+1); if(tube) ctx.fillText(t,pad+tw+gap,H/2+1);
  return cv;
}
const LB_DPI=180;  // Brother P-touch heads, and fine for most label printers
function lbTapeImg(L,key){
  const T=LB_TAPES[key], H=Math.round(T.mm*0.78/25.4*LB_DPI)*2;  // ~78% of the tape is printable; 2x for a crisp image
  if(!T.tube&&T.mm>=12) return lbCard(L,Math.round(H*3.2),H,LB.qr);
  return lbStrip(L,H,!!T.tube);
}
const lbName=L=>"944-label-"+L.code+".png";

/* ---------- the Labels sheet ---------- */
function lbRender(){
  if(!LB) return; let el=$("#lbm");
  if(!el){ el=document.createElement("div"); el.id="lbm"; el.className="sheet lbm"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true"); el.setAttribute("aria-label","Labels"); document.body.appendChild(el); document.body.style.overflow="hidden"; }
  const q=lbQ(), O=[["sheet","Sheet"],["tape","Label printer"],["share","Phone app"],["code","Marker"]], oi=Math.max(0,O.findIndex(x=>x[0]===LB.out)), n=q.length, dis=n?"":" disabled";
  const list=n?'<ul class="rows lbq">'+q.map((L,i)=>'<li class="row"><span class="lbcode">'+esc(L.code)+'</span><span class="main lbt"><b>'+esc(L.t)+'</b><span class="fine">'+esc(L.s||"")+'</span></span><button class="iconbtn" type="button" data-lbdel="'+i+'" aria-label="Remove '+esc(L.code)+'">'+ICON.x+'</button></li>').join("")+'</ul>'
    :'<div class="pad"><p class="fine">No labels yet. Tap the tag beside a step in any procedure, or make your own below.</p></div>';
  const printBtn=IN_ARTIFACT&&!(IN_APP&&window.ShopApp&&window.ShopApp.printHtml)
    ?'<button class="btn primary" type="button" data-lb="print"'+dis+'>Save '+n+' label'+(n===1?"":"s")+' to print</button>'
    :'<button class="btn primary" type="button" data-lb="print"'+dis+'>Print '+n+' label'+(n===1?"":"s")+'</button>';
  const artNote=IN_ARTIFACT?' Here in Claude the labels are saved as a file: open it in a browser and print from there.':'';
  let body="";
  if(LB.out==="sheet") body='<div class="pad col">'+
      '<label class="fld"><span>Sticker sheet</span><select id="lbSheet">'+Object.entries(LB_SHEETS).map(([k,s])=>'<option value="'+k+'"'+(k===LB.sheet?" selected":"")+'>'+esc(s.name)+'</option>').join("")+'</select></label>'+
      lbQrToggle()+printBtn+
      '<p class="fine">In the print window, set the scale to 100% (not "fit to page"). Choose Save as PDF there to keep a copy.'+artNote+'</p></div>';
  else if(LB.out==="tape") body='<div class="pad col">'+lbTapeSel()+(!LB_TAPES[LB.tape].tube&&LB_TAPES[LB.tape].mm>=12?lbQrToggle():"")+printBtn+
      '<p class="fine">Works when your label maker is installed as a printer on this computer, like a Brother P-touch over USB with its driver. Pick it in the print window and set the paper to the same tape.'+artNote+'</p></div>';
  else if(LB.out==="share") body='<div class="pad col">'+lbTapeSel()+(!LB_TAPES[LB.tape].tube&&LB_TAPES[LB.tape].mm>=12?lbQrToggle():"")+
      '<div class="row-actions">'+(lbCanShare()?'<button class="btn primary" type="button" data-lb="share"'+dis+'>Share to label app</button>':'')+(IN_APP?'':'<button class="btn'+(lbCanShare()?'':' primary')+'" type="button" data-lb="dl"'+dis+'>'+ICON.down+'Download image'+(n===1?"":"s")+'</button>')+'</div>'+
      '<p class="fine">Send the images to your label maker\'s own app, like Brother iPrint&amp;Label or P-touch Design&amp;Print, and print from there over Bluetooth.</p>'+
      '<div class="lbprev" id="lbPrev"></div></div>';
  else body='<div class="pad col"><p>Write the code on the bag, tag or tape with a marker. Type it in the search box later and the app opens that step.</p>'+
      '<div class="lbcodes">'+q.map(L=>'<span>'+esc(L.code)+'</span>').join("")+'</div></div>';
  el.innerHTML='<div class="card">'+
    '<div class="lbtop"><button class="btn small" type="button" data-lb="close">✕ Close</button><span class="lbtitle">Labels</span>'+(n?'<button class="btn small" type="button" data-lb="clear">Clear all</button>':'<span></span>')+'</div>'+
    '<div class="panel"><h3>To print<small>'+n+'</small></h3>'+list+'</div>'+
    '<div class="seg slider" role="tablist" style="--n:'+O.length+';--i:'+oi+'">'+O.map(([k,nm])=>'<button type="button" role="tab" data-lbout="'+k+'" aria-selected="'+(k===LB.out)+'">'+nm+'</button>').join("")+'</div>'+
    '<div class="panel">'+body+'</div>'+
    '<details class="panel tqp lbown"><summary><span>Make your own label</span></summary><div class="pad col">'+
      '<label class="fld"><span>What it is</span><input id="lbOwnT" maxlength="60" placeholder="e.g. DME harness plug"></label>'+
      '<label class="fld"><span>Detail (optional)</span><input id="lbOwnS" maxlength="90" placeholder="e.g. Goes to the plug behind the passenger kick panel"></label>'+
      '<label class="tick"><input type="checkbox" id="lbOwnBag" checked> Track it as a bag (where it\'s stored, photos, back on)</label>'+
      '<div><button class="btn" type="button" data-lb="own">'+ICON_TAG+'Add label</button></div></div></details>'+
  '</div>';
  if(LB.out==="share") lbPreview();
}
const lbCanShare=()=>!!((IN_APP&&window.ShopApp&&window.ShopApp.shareImages)||(!IN_APP&&!IN_ARTIFACT&&navigator.canShare));
const lbQrToggle=()=>'<label class="tick"><input type="checkbox" id="lbQr"'+(LB.qr?" checked":"")+(qrLib?"":" disabled")+'> QR code that opens this step'+(qrLib?"":qrLib===false?" (couldn't load)":" (loading…)")+'</label>';
const lbTapeSel=()=>'<label class="fld"><span>Tape or tube</span><select id="lbTape">'+Object.entries(LB_TAPES).map(([k,t])=>'<option value="'+k+'"'+(k===LB.tape?" selected":"")+'>'+esc(t.name)+'</option>').join("")+'</select></label>';
function lbPreview(){ const box=$("#lbPrev"); if(!box) return; box.innerHTML=""; lbQ().slice(0,12).forEach(L=>{ const c=lbTapeImg(L,LB.tape); c.className="lbimg"; c.style.height=c.width/c.height>4.5?"30px":"84px"; box.appendChild(c); }); }

/* print: one sheet of cells, or one page per label sized to the tape */
function lbPages(){
  const q=lbQ(); let css="", html="";
  if(LB.out==="sheet"){
    const s=LB_SHEETS[LB.sheet], per=s.cols*s.rows, px=300;
    css="@page{size:8.5in 11in;margin:0}";
    for(let p=0;p<q.length;p+=per){
      html+='<div class="lbpage" style="position:relative;width:8.5in;height:11in;page-break-after:always;overflow:hidden">'+
        q.slice(p,p+per).map((L,i)=>{ const c=i%s.cols, r=Math.floor(i/s.cols);
          return '<img alt="" src="'+lbCard(L,Math.round(s.w*px),Math.round(s.h*px),LB.qr).toDataURL("image/png")+'" style="position:absolute;left:'+(s.left+c*(s.w+s.gx))+'in;top:'+(s.top+r*(s.h+s.gy))+'in;width:'+s.w+'in;height:'+s.h+'in;'+(s.cut?"outline:1px dashed #999;":"")+'">'; }).join("")+'</div>';
    }
  } else {
    const T=LB_TAPES[LB.tape], imgs=q.map(L=>lbTapeImg(L,LB.tape)), maxW=Math.max(...imgs.map(c=>c.width/c.height));
    const lenMm=Math.max(25,Math.ceil(T.mm*maxW));
    css="@page{size:"+lenMm+"mm "+T.mm+"mm;margin:0}";
    html=imgs.map(c=>'<div style="width:'+lenMm+'mm;height:'+T.mm+'mm;display:flex;align-items:center;page-break-after:always;overflow:hidden"><img alt="" src="'+c.toDataURL("image/png")+'" style="height:'+(T.mm*0.78).toFixed(2)+'mm;width:auto"></div>').join("");
  }
  return {css,html};
}
async function lbPrint(){
  if(!lbQ().length) return;
  const {css,html}=lbPages();
  const doc='<!doctype html><html><head><meta charset="utf-8"><title>944 labels</title><style>'+css+'html,body{margin:0;background:#fff}</style></head><body>'+html+'</body></html>';
  if(IN_APP&&window.ShopApp&&window.ShopApp.printHtml){ window.ShopApp.printHtml("944 labels",doc); return; }
  if(IN_ARTIFACT){ try{ const dl=await window.claude.use("downloads"); if(dl){ await dl.save({filename:"944-labels-"+today()+".html",data:doc}); toast("Labels saved. Open the file in a browser and print it."); return; } }catch(e){ if(e&&e.code==="declined") return; } toast("Couldn't save the file here"); return; }
  let host=$("#lbprint"); if(host) host.remove(); host=document.createElement("div"); host.id="lbprint"; host.innerHTML=html;
  const st=document.createElement("style"); st.id="lbprintcss"; st.textContent=css+"@media print{html,body.lbp{background:#fff!important}body.lbp>*:not(#lbprint){display:none!important}#lbprint{display:block!important}}";
  const old=$("#lbprintcss"); if(old) old.remove();
  document.head.appendChild(st); document.body.appendChild(host); document.body.classList.add("lbp");
  const done=()=>{ document.body.classList.remove("lbp"); host.remove(); st.remove(); removeEventListener("afterprint",done); };
  addEventListener("afterprint",done);
  setTimeout(()=>{ try{ window.print(); }catch(e){ toast("This view can't open the print window. Use Download instead."); done(); } },120);
}
async function lbFiles(){ return Promise.all(lbQ().map(L=>new Promise(r=>lbTapeImg(L,LB.tape).toBlob(b=>r(new File([b],lbName(L),{type:"image/png"})),"image/png")))); }
async function lbShare(){
  if(IN_APP&&window.ShopApp&&window.ShopApp.shareImages){
    window.ShopApp.shareImages(JSON.stringify(lbQ().map(L=>({name:lbName(L),data:lbTapeImg(L,LB.tape).toDataURL("image/png").split(",")[1]})))); return; }
  const files=await lbFiles();
  try{ if(navigator.canShare&&navigator.canShare({files})){ await navigator.share({files,title:"944 labels"}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
  lbDownload(files);
}
async function lbDownload(files){
  files=files||await lbFiles();
  if(IN_ARTIFACT){ try{ const dl=await window.claude.use("downloads"); if(!dl) throw 0; for(const f of files) await dl.save({filename:f.name,data:f}); toast(files.length===1?"Image saved":files.length+" images saved"); }catch(e){ if(!(e&&e.code==="declined")) toast("Couldn't save the images here"); } return; }
  files.forEach((f,i)=>setTimeout(()=>{ const a=document.createElement("a"); a.href=URL.createObjectURL(f); a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); },i*250));
}

/* ---------- jump back from a code ---------- */
function lbLookup(code){
  const c=String(code||"").trim().toUpperCase(); if(!/^[A-Z0-9]{1,6}(-\d{1,3})?$/.test(c)) return null;
  const e=((S.labels||{}).codes||{})[c]; if(e) return {car:null,e,code:c};
  for(const id of Object.keys(S.fleet.cars||{})){ const d=S.fleet.cars[id], x=d&&d.labels&&d.labels.codes&&d.labels.codes[c]; if(x) return {car:id,e:x,code:c}; }
  return null;
}
function lbGo(code){
  const hit=lbLookup(code); if(!hit) return false; const {e}=hit;
  if(hit.car) switchCar(hit.car);
  if(e.k==="own"){ if(S.bags[hit.code]) bagOpen(hit.code); else toast(hit.code+": "+e.t); return true; }
  if(!PAGES[e.ref]){ toast("That page isn't in the offline copy"); return true; }
  openPage(e.ref);
  if(e.k==="step") setTimeout(()=>{ const li=document.querySelectorAll("#doc ol > li")[e.step]; if(li){ const y=li.getBoundingClientRect().top+window.scrollY-window.innerHeight/3; window.scrollTo({top:Math.max(0,y)}); li.classList.add("lbhit"); setTimeout(()=>li.classList.remove("lbhit"),2400); } },80);
  return true;
}
function lbSearchHit(q){
  const h=lbLookup(q); if(!h) return "";
  const {e,code}=h, what=e.k==="own"?"Your label":e.k==="step"?"Label for step "+(e.step+1):"Job label";
  const name=e.k==="own"?e.t:(PAGES[e.ref]?pageTitle(e.ref):"");
  const bag=h.car?null:S.bags[code];
  return '<div class="panel lbhitp"><button class="lbgo" type="button" data-lbgo="'+esc(code)+'"><span class="lbcode">'+esc(code)+'</span><span><b>'+what+'</b>'+(name?'<span class="fine">'+esc(name)+'</span>':'')+(bag?'<span class="fine">'+(bag.state==="on"?"Back on the car":"Off the car")+(bag.where?" · "+esc(bag.where):"")+'</span>':'')+'</span><span class="go">Open ›</span></button>'+(bag?'<div class="pad"><button class="btn small" type="button" data-bag="'+esc(code)+'">Bag details</button></div>':'')+'</div>';
}

/* ---------- Bags ---------- */
const BAG_OFF=/\b(remove|removing|disconnect|detach|take off|unbolt|unscrew|pull|drain|disassemble|separate|withdraw|extract|loosen)\b/i;
const BAG_ON=/\b(install|installing|reinstall|refit|fit|attach|reattach|connect|reconnect|tighten|torque|mount|secure|reassemble|assemble|replace|insert|position|bolt)\b/i;
const BAG_REV=/\breverse\b.*\b(removal|disassembly|order)\b|\b(removal|disassembly)\b.*\breverse\b/i;
const BAG_STOP=new Set("a an and the of to for with on in from at by its it this that these those then into onto off out up down as or be is are using use new old all any each both two three four five six eight bolts bolt nuts nut screws screw clips clip".split(" "));
const bagToks=s=>String(s||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!BAG_STOP.has(w)&&!BAG_OFF.test(w)&&!BAG_ON.test(w));
function bagEnsure(code,ref,step,what){
  if(!S.bags[code]){ S.bags[code]={code,ref,step,what:String(what||"").slice(0,140),where:"",state:"off",at:Date.now()}; save("bags"); }
  return S.bags[code];
}
/* the step that puts this bag back, or -1: the later install step sharing the most part words, else "reverse of removal" */
function bagTarget(p,step){
  if(step==null||!p||!p.steps) return -1;
  const want=new Set(bagToks(p.steps[step])); let best=-1, score=0;
  p.steps.forEach((s,j)=>{ if(j<=step||!BAG_ON.test(s)||/^\W*(remove|disconnect|detach)\b/i.test(s)) return;
    const n=bagToks(s).filter(w=>want.has(w)).length; if(n>score){ score=n; best=j; } });
  if(best>=0) return best;
  return p.steps.findIndex((s,j)=>j>step&&BAG_REV.test(s));
}
/* a bag's install step: the one you picked in the bag, else the matched one */
const bagBack=(p,b)=>b.back!=null&&p&&b.back<p.steps.length?b.back:bagTarget(p,b.step);
const bagTag=(b,verb,kind)=>'<button class="bagchip '+kind+'" type="button" data-bag="'+esc(b.code)+'"><span class="bk">'+verb+'</span><span class="bc">'+esc(b.code)+'</span>'+(b.where?'<span class="bw">'+esc(b.where)+'</span>':'')+'</button>';
const bagsOfJob=ref=>Object.values(S.bags).filter(b=>b.ref===ref);
const bagWhere=b=>b.where?" · "+b.where:"";
/* "Bagged WP-03" on the removal step, "Use bag WP-03" on the install step */
function bagChips(p,i){
  const mine=bagsOfJob(p.key); if(!mine.length) return "";
  const out=[];
  mine.filter(b=>b.step===i).forEach(b=>out.push(bagTag(b,b.state==="on"?"Back on":"Bagged",b.state==="on"?"on":"off")));
  mine.filter(b=>b.state==="off"&&b.step!=null&&b.step!==i&&bagBack(p,b)===i).forEach(b=>out.push(bagTag(b,"Use bag","use")));
  return out.length?'<span class="bagchips bs-c lbx">'+out.join("")+'</span>':"";
}
/* the "what's left" check under a job's steps */
function bagLeft(p){
  const off=bagsOfJob(p.key).filter(b=>b.state==="off"); if(!off.length) return "";
  const n=p.steps.length, done=(S.steps[p.key]||[]).length, end=n&&done>=n-1;
  const loose=off.filter(b=>bagBack(p,b)<0);
  if(!end&&!loose.length) return "";
  const list=end?off:loose;
  return '<div class="panel bagleft'+(end?' warn':'')+'"><h3>'+(end?'Still off the car':'Bags with no install step')+'<small>'+list.length+'</small></h3><div class="pad col">'+
    '<p class="fine">'+(end?"These bags haven't gone back on yet. Check them before you call the job done.":"The app couldn't tell which step puts these back. Mark them back on when they're done.")+'</p>'+
    '<div class="bagchips">'+list.map(b=>'<button class="bagchip use" type="button" data-bag="'+esc(b.code)+'">'+esc(b.code)+esc(bagWhere(b))+'</button>').join("")+'</div></div></div>';
}
/* tag buttons and bag chips on each step of the open page */
function lbWireSteps(key){
  const p=jobOf(key); if(!p) return; const lis=[...document.querySelectorAll("#doc ol > li")];
  lis.forEach((li,i)=>{ li.querySelectorAll(":scope > .lbx").forEach(n=>n.remove());
    const b=document.createElement("button"); b.type="button"; b.className="iconbtn lbtag lbx"; b.dataset.lbstep=i; b.setAttribute("aria-label","Make a label for step "+(i+1)); b.title="Label"; b.innerHTML=ICON_TAG;
    const ck=li.querySelector(":scope > .stepck"); li.insertBefore(b,ck?ck.nextSibling:li.firstChild);
    const ch=bagChips(p,i); if(ch){ const d=document.createElement("div"); d.className="lbx stepx"; d.innerHTML=ch; const sub=li.querySelector(":scope > ol, :scope > ul"); li.insertBefore(d,sub||null); } });
  const old=$("#bagLeft"); if(old) old.remove();
  const left=bagLeft(p); if(left){ const d=document.createElement("div"); d.id="bagLeft"; d.innerHTML=left; const nb=document.querySelector(".nextbar")||$("#doc"); nb.after(d); }
}
/* ticking an install step puts its bags back on; unticking it takes them off again */
function bagStep(key,i,on){
  const p=jobOf(key); if(!p) return; let ch=0;
  bagsOfJob(key).forEach(b=>{ if(b.step===i||bagBack(p,b)!==i) return;
    if(on&&b.state==="off"){ b.state="on"; b.onAt=Date.now(); b.onBy=i; ch++; }
    else if(!on&&b.state==="on"&&b.onBy===i){ b.state="off"; delete b.onAt; delete b.onBy; ch++; } });
  if(ch) save("bags");
  if(bagsOfJob(key).length) lbWireSteps(key);
  if(ch&&on) toast(ch===1?"Bag marked back on the car":ch+" bags marked back on the car");
}

/* ---------- Garage › Bags ---------- */
function viewBags(){
  const all=Object.values(S.bags), off=all.filter(b=>b.state==="off"), on=all.filter(b=>b.state==="on"), nq=lbQ().length;
  const lbBtn='<div class="row-actions"><button class="btn" type="button" data-lbopen>'+ICON_TAG+'Labels'+(nq?' to print ('+nq+')':'')+'</button></div>';
  if(!all.length) return '<div class="empty"><strong>No bags yet</strong>When you take something apart, tap the tag beside that step to label its bag of bolts. Each bag shows up here with where you stored it, and the install step tells you which bag to grab.</div>'+lbBtn;
  const byJob=new Map(); off.forEach(b=>{ const k=b.ref||""; if(!byJob.has(k)) byJob.set(k,[]); byJob.get(k).push(b); });
  const row=b=>{ const p=jobOf(b.ref), tgt=p?bagBack(p,b):-1;
    return '<li class="row"><button class="main bagrow" type="button" data-bag="'+esc(b.code)+'"><span class="lbcode">'+esc(b.code)+'</span><span class="lbt"><b>'+esc(b.what||(p?p.title:"Bag"))+'</b><span class="fine">'+(b.where?"📍 "+esc(b.where)+" · ":"")+(b.state==="on"?"Back on":tgt>=0?"Goes back at step "+(tgt+1):p?"No install step found":"Your own label")+'</span></span></button></li>'; };
  return '<div class="jstats"><div><b>'+off.length+'</b><span>off the car</span></div><div><b>'+on.length+'</b><span>back on</span></div><div><b>'+[...byJob.keys()].filter(Boolean).length+'</b><span>job'+([...byJob.keys()].filter(Boolean).length===1?'':'s')+' apart</span></div></div>'+lbBtn+bagOrderHTML()+
    [...byJob].map(([ref,list])=>{ const p=jobOf(ref); return '<div class="panel"><h3>'+(p?'<button class="linkbtn" type="button" data-open="'+esc(ref)+'">'+esc(p.title)+'</button>':'Other bags')+'<small>'+list.length+'</small></h3><ul class="rows">'+list.sort((a,b)=>(a.step??-1)-(b.step??-1)).map(row).join("")+'</ul></div>'; }).join("")+
    (on.length?'<details class="panel tqp bagon"><summary><span>Back on the car</span><small>'+on.length+'</small></summary><ul class="rows">'+on.map(row).join("")+'</ul></details>':'');
}
/* put-back order across jobs: last apart, first back together */
function bagOrderHTML(){
  const jobs=new Map(); Object.values(S.bags).filter(b=>b.state==="off"&&b.ref).forEach(b=>{ const j=jobs.get(b.ref)||{ref:b.ref,n:0,last:0}; j.n++; j.last=Math.max(j.last,b.at); jobs.set(b.ref,j); });
  if(jobs.size<2) return "";
  const order=[...jobs.values()].sort((a,b)=>b.last-a.last);
  return '<div class="panel"><h3>Put-back order<small>'+order.length+' jobs</small></h3><ol class="rows bagorder">'+order.map((j,i)=>{ const p=jobOf(j.ref); return '<li class="row"><button class="main" type="button" data-open="'+esc(j.ref)+'"><span class="n">'+(i+1)+'</span><span class="t">'+esc(p?p.title:"Job")+'</span><span class="cpg">'+j.n+' bag'+(j.n===1?'':'s')+'</span></button></li>'; }).join("")+'</ol>'+
    '<div class="pad"><p class="fine">Roughly the reverse of how it came apart: the last job you took apart usually goes back first. Check Clark\'s page where one part has to go in before another.</p></div></div>';
}

/* ---------- one bag ---------- */
let BAG=null;
function bagOpen(code){ BAG=code; bagRender(); }
function bagClose(){ BAG=null; const el=$("#bagm"); if(el) el.remove(); if(!LB) document.body.style.overflow=""; const y=window.scrollY; render(); window.scrollTo(0,y); }
function bagRender(){
  const b=S.bags[BAG]; if(!b){ bagClose(); return; }
  let el=$("#bagm"); if(!el){ el=document.createElement("div"); el.id="bagm"; el.className="sheet lbm"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true"); el.setAttribute("aria-label","Bag "+b.code); document.body.appendChild(el); document.body.style.overflow="hidden"; }
  const p=jobOf(b.ref), tgt=p?bagBack(p,b):-1, own0=(S.labels.codes[b.code]||{}).k==="own";
  el.innerHTML='<div class="card">'+
    '<div class="lbtop"><button class="btn small" type="button" data-bagx="close">✕ Close</button><span class="lbtitle">Bag '+esc(b.code)+'</span><span></span></div>'+
    '<div class="seg slider" role="tablist" style="--n:2;--i:'+(b.state==="on"?1:0)+'"><button type="button" role="tab" data-bagst="off" aria-selected="'+(b.state==="off")+'">Off the car</button><button type="button" role="tab" data-bagst="on" aria-selected="'+(b.state==="on")+'">Back on</button></div>'+
    '<div class="panel"><div class="pad col">'+
      '<label class="fld"><span>What\'s in it</span><input id="bagWhat" maxlength="140" value="'+esc(b.what)+'" placeholder="e.g. 6 water pump bolts, 2 studs"></label>'+
      '<label class="fld"><span>Where it\'s stored</span><input id="bagWhere" maxlength="60" value="'+esc(b.where)+'" placeholder="e.g. Shelf 2, bin B"></label>'+
      stripHTML(own("bag:"+b.code),"Photos")+
    '</div></div>'+
    (p?'<div class="panel"><h3>'+esc(p.title)+'</h3><div class="pad col">'+
      (b.step!=null?'<p><b>Came off at step '+(b.step+1)+'</b> '+esc(p.steps[b.step]||"")+'</p>':'')+
      (b.step!=null?'<label class="fld"><span>Goes back at</span><select id="bagBack"><option value="-1"'+(tgt<0?' selected':'')+'>No step: I\'ll mark it back on myself</option>'+p.steps.map((x,j)=>j>b.step?'<option value="'+j+'"'+(j===tgt?' selected':'')+'>Step '+(j+1)+': '+esc(x.slice(0,70))+'</option>':'').join("")+'</select></label>'+
        '<p class="fine">'+(b.back!=null?'You picked this step.':tgt>=0?'Matched by the part names in Clark\'s steps. Check it\'s the right one.':'The app couldn\'t find the step that puts this back.')+(tgt>=0?' Ticking that step marks this bag back on.':' Mark it back on when it\'s done.')+'</p>':'')+
      '<div class="row-actions"><button class="btn small" type="button" data-bagx="open">Open the job</button><button class="btn small" type="button" data-bagx="label">'+ICON_TAG+'Print label again</button></div>'+
    '</div></div>':own0?'<div class="row-actions"><button class="btn small" type="button" data-bagx="label">'+ICON_TAG+'Print label again</button></div>':'')+
    '<details class="panel tqp"><summary><span>Missing or damaged hardware</span></summary><div class="pad col">'+
      '<label class="fld"><span>What needs replacing</span><input id="hwName" placeholder="e.g. Water pump bolt"></label>'+
      '<div class="lbpair"><label class="fld"><span>Size or part number</span><input id="hwPn" placeholder="e.g. M8 x 1.25 x 30"></label><label class="fld"><span>How many</span><input id="hwQty" type="number" inputmode="numeric" min="1" value="1"></label></div>'+
      '<div><button class="btn" type="button" data-bagx="hw">Add to parts list</button></div>'+
      '<p class="fine">It goes on Garage › Parts list'+(p?', linked to this job':'')+'.</p></div></details>'+
    '<div><button class="btn small danger" type="button" data-bagx="del">Delete this bag</button></div>'+
  '</div>';
  fillStrips();
}

document.addEventListener("click",e=>{
  const t=e.target;
  const st=t.closest("[data-lbstep]"); if(st){ e.stopPropagation(); const p=current&&jobOf(current.key); if(p) lbAdd([lbForStep(p,+st.dataset.lbstep)]); return; }
  const jb=t.closest("[data-lbjob]"); if(jb){ const p=jobOf(jb.dataset.lbjob); if(p) lbAdd([lbForJob(p)]); return; }
  const gg=t.closest("[data-lbgo]"); if(gg){ lbGo(gg.dataset.lbgo); return; }
  if(t.closest("[data-lbopen]")){ lbOpen(); return; }
  const bg=t.closest("[data-bag]"); if(bg&&!t.closest("#bagm")){ e.stopPropagation(); bagOpen(bg.dataset.bag); return; }
  if(LB&&t.closest("#lbm")){
    if(t===$("#lbm")){ lbClose(); return; }
    const o=t.closest("[data-lbout]"); if(o){ LB.out=S.ui.lbOut=o.dataset.lbout; lbSaveQ(); lbRender(); return; }
    const d=t.closest("[data-lbdel]"); if(d){ lbQ().splice(+d.dataset.lbdel,1); lbSaveQ(); lbRender(); return; }
    const a=(t.closest("[data-lb]")||{}).dataset; if(!a) return;
    if(a.lb==="close") lbClose();
    else if(a.lb==="clear"){ S.ui.lq=[]; lbSaveQ(); lbRender(); }
    else if(a.lb==="print") lbPrint();
    else if(a.lb==="share") lbShare();
    else if(a.lb==="dl") lbDownload();
    else if(a.lb==="own"){ const tt=$("#lbOwnT").value.trim(); if(!tt){ $("#lbOwnT").focus(); return; } const L=lbForOwn(tt.slice(0,60),$("#lbOwnS").value.trim().slice(0,90),$("#lbOwnBag").checked); lbQ().push(L); lbSaveQ(); lbRender(); toast("Added "+L.code); }
    return;
  }
  if(!BAG||!t.closest("#bagm")) return; const b=S.bags[BAG]; if(!b) return;
  if(t===$("#bagm")){ bagClose(); return; }
  const s2=t.closest("[data-bagst]"); if(s2){ b.state=s2.dataset.bagst; if(b.state==="on") b.onAt=Date.now(); else { delete b.onAt; delete b.onBy; } save("bags"); bagRender(); return; }
  const a=(t.closest("[data-bagx]")||{}).dataset; if(!a) return;
  if(a.bagx==="close") bagClose();
  else if(a.bagx==="hw"){ const name=$("#hwName").value.trim(); if(!name){ $("#hwName").focus(); return; }
    S.parts.push({id:uidMake(),name:name.slice(0,120),pn:$("#hwPn").value.trim().slice(0,40),price:"",qty:Math.max(1,Math.round(+$("#hwQty").value||1)),bought:false,k:b.ref||null,at:Date.now(),bag:b.code});
    save("parts"); toast("Added to your parts list"); $("#hwName").value=""; $("#hwPn").value=""; $("#hwQty").value=1; }
  else if(a.bagx==="open"){ const ref=b.ref, step=b.step; BAG=null; $("#bagm").remove(); document.body.style.overflow=""; $("#q").value=""; openPage(ref);
    if(step!=null) setTimeout(()=>{ const li=document.querySelectorAll("#doc ol > li")[step]; if(li){ const y=li.getBoundingClientRect().top+window.scrollY-window.innerHeight/3; window.scrollTo({top:Math.max(0,y)}); } },80); }
  else if(a.bagx==="label"){ const p=jobOf(b.ref), e0=S.labels.codes[b.code]; let L=null;
    if(p) L=b.step!=null?lbForStep(p,b.step):lbForJob(p); else if(e0&&e0.k==="own") L={code:b.code,t:e0.t,s:e0.s,kind:"bag"};
    if(L){ BAG=null; $("#bagm").remove(); lbAdd([L]); } }
  else if(a.bagx==="del"){ const btn=t.closest("[data-bagx]"); if(!btn.dataset.sure){ btn.dataset.sure="1"; btn.textContent="Tap again to delete"; return; } const gone=S.bags[BAG]; delete S.bags[BAG]; save("bags"); bagClose(); toast("Bag deleted",()=>{ S.bags[gone.code]=gone; save("bags"); render(); }); }
},true);
document.addEventListener("input",e=>{
  if(!BAG||!e.target.closest("#bagm")) return; const b=S.bags[BAG]; if(!b) return;
  if(e.target.id==="bagWhat") b.what=e.target.value.slice(0,140); else if(e.target.id==="bagWhere") b.where=e.target.value.slice(0,60); else return;
  clearTimeout(bagRender.t); bagRender.t=setTimeout(()=>save("bags"),400);
});
document.addEventListener("change",e=>{
  if(BAG&&e.target.id==="bagBack"){ const b=S.bags[BAG]; if(b){ b.back=+e.target.value; save("bags"); bagRender(); } return; }
  if(!LB||!e.target.closest("#lbm")) return; const t=e.target;
  if(t.id==="lbSheet"){ LB.sheet=S.ui.lbSheet=t.value; lbSaveQ(); }
  else if(t.id==="lbTape"){ LB.tape=S.ui.lbTape=t.value; lbSaveQ(); lbRender(); }
  else if(t.id==="lbQr"){ LB.qr=S.ui.lbQr=t.checked; lbSaveQ(); if(LB.out==="share") lbPreview(); }
});
document.addEventListener("keydown",e=>{ if(e.key!=="Escape"&&!(IS_TV&&e.key==="Backspace"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return; if(BAG){ e.preventDefault(); bagClose(); } else if(LB){ e.preventDefault(); lbClose(); } });
/* a scanned QR opens the app at #l=CODE */
function lbHash(){ const m=location.hash.match(/^#l=([A-Za-z0-9-]+)/); if(!m) return false; history.replaceState(null,"",location.pathname+location.search); if(!lbGo(decodeURIComponent(m[1]))) toast("Label "+decodeURIComponent(m[1]).toUpperCase()+" isn't on this device. Open it on the phone or computer that made it."); return true; }

/* ---------- Router ---------- */
let current=null; // {key, anchor} when reading a page
const backStack=[];
const RP={"engines":[{"id":"stock","name":"Keep stock 2.5 8V","sub":"Rebuild the original M44 four","hp":"~150 hp (stock 1988)","diff":1},{"id":"ls","name":"GM LS V8","sub":"LS1/LS6, 5.3/6.0 truck, LS3","hp":"350-450 hp typical","diff":3},{"id":"k07","name":"VW 07K 2.5 five","sub":"Jetta/Golf/Rabbit/Beetle 2005-14","hp":"150-170 hp stock, turbo-friendly","diff":3}],"trans":[{"id":"t944","name":"944 5-speed (rebuild)","sub":"The car's own transaxle"},{"id":"t951","name":"944 Turbo transaxle","sub":"Stronger 5-speed from a 951"},{"id":"t01e","name":"Audi 01E 6-speed","sub":"2WD version, imported from Europe"},{"id":"tc5","name":"C5 Corvette transaxle","sub":"1997-2004 rear 6-speed + torque tube"}],"combo":{"stock|t944":{"lv":"ok","note":"Factory setup. Everything is in Clark's manual."},"stock|t951":{"lv":"warn","note":"Usually a strength or ratio upgrade. Check clutch and torque tube compatibility first (turbo cars use a different clutch)."},"stock|t01e":{"lv":"no","note":"Not worth it on a stock engine. The 01E needs custom machining."},"stock|tc5":{"lv":"no","note":"Not a sensible pairing."},"ls|t944":{"lv":"warn","note":"G-Force's kit keeps the stock transaxle and torque tube. Owners report the NA transaxle and axles are the weak link at V8 torque."},"ls|t951":{"lv":"ok","note":"Common upgrade path for V8 cars. Confirm parts with your kit vendor."},"ls|t01e":{"lv":"expert","note":"Done on Rennlist with an LS3: bolts to the torque tube, but needs a machined coupler, a shorter left axle and shifter changes."},"ls|tc5":{"lv":"expert","note":"Major fabrication. The one documented 944 build reworked the rear suspension; the owner said a tube-frame car would have cost less."},"k07|t944":{"lv":"ok","note":"Keeps the 944 rear end. The work is at the front: bellhousing, mounts, ECU."},"k07|t951":{"lv":"ok","note":"Good match if you plan to turbocharge the five."},"k07|t01e":{"lv":"expert","note":"An all-VW/Audi drivetrain. Same custom coupler, axle and shifter work as the LS + 01E builds."},"k07|tc5":{"lv":"no","note":"Not a sensible pairing."}},"phases":[{"id":"p1","name":"Plan & paperwork"},{"id":"p2","name":"Teardown & catalog"},{"id":"p3","name":"Body & rust"},{"id":"p4","name":"Paint"},{"id":"p5","name":"Suspension, steering & brakes"},{"id":"p6","name":"Engine"},{"id":"p7","name":"Clutch, torque tube & transaxle"},{"id":"p8","name":"Fuel, cooling & electrical"},{"id":"p9","name":"Interior & trim"},{"id":"p10","name":"Reassembly & shakedown"}],"tasks":[{"id":"baseline-inspection-compression-leak-down","ph":"p1","sys":"plan","tag":"check","title":"Baseline inspection: compression, leak-down, rust map, photos","hrs":6,"lo":0,"hi":60,"k":"shop-manual/eng-15.htm","note":"Record what you start with. It sets the budget and tells you which jobs can wait."},{"id":"decode-vin-and-option-codes","ph":"p1","sys":"plan","tag":"check","title":"Decode VIN and option codes","hrs":1,"lo":0,"hi":0,"k":"shop-manual/body-01.htm"},{"id":"check-your-state-s-rules","ph":"p1","sys":"plan","tag":"check","title":"Check your state's rules for an engine swap before buying anything","hrs":2,"lo":0,"hi":0,"e":["ls","k07"],"note":"Rules vary by state. In California the donor engine must be the same model year as the car or newer, keep all of its emissions equipment, and pass a BAR Referee inspection. Some states exempt cars this old. Confirm locally.","u":true},{"id":"tell-your-insurer-about-the","ph":"p1","sys":"plan","tag":"check","title":"Tell your insurer about the swap; ask about agreed-value cover","hrs":1,"lo":0,"hi":0,"e":["ls","k07"]},{"id":"buy-the-ls-donor-engine","ph":"p1","sys":"eng","tag":"source","title":"Buy the LS donor engine (with harness and ECU)","hrs":6,"lo":1500,"hi":5000,"e":["ls"],"note":"Common picks: LS1 (1998-2002 Camaro/Firebird, 1997-2004 C5 Corvette) or cheaper 5.3/6.0 truck engines (LM7, LQ4). Truck intakes and accessories are tall: plan on car-style parts to clear the hood (verify for your hood).","u":true,"lead":4},{"id":"buy-an-ls-swap-kit","ph":"p1","sys":"eng","tag":"source","title":"Buy an LS swap kit: mounts, crossmember spacers, oil pan, bellhousing adapter","hrs":3,"lo":2000,"hi":4500,"e":["ls"],"note":"Example: G-Force GF-LS944. Adapts a C5 bellhousing to the 944 torque tube, keeps the 944 power steering pump, needs a remote oil filter. Price varies; get a quote.","u":true,"lead":6},{"id":"find-a-c5-manual-bellhousing","ph":"p1","sys":"drive","tag":"source","title":"Find a C5 manual bellhousing, LS flywheel and clutch","hrs":3,"lo":600,"hi":1500,"e":["ls"],"t":["t944","t951","t01e"],"note":"The G-Force kit does not include the bellhousing. Its kit has the GM slave, remote bleeder and a 944-spline clutch disc.","lead":3},{"id":"buy-the-07k-donor-with","ph":"p1","sys":"eng","tag":"source","title":"Buy the 07K donor (with harness, ECU, key and cluster if possible)","hrs":5,"lo":600,"hi":2500,"e":["k07"],"note":"2005-2014 VW Jetta, Golf, Rabbit, Beetle or Passat 2.5. Codes BGP/BGQ early, CBTA/CBUA from 2008. One Rennlist builder paid $600 for a CBU with harness. VW ECUs have an immobilizer: bring the key and cluster or plan a standalone ECU.","u":true,"lead":4},{"id":"source-the-944-turbo-transaxle","ph":"p1","sys":"drive","tag":"source","title":"Source the 944 Turbo transaxle","hrs":4,"lo":1200,"hi":3500,"k":"shop-manual/trans-04.htm","t":["t951"],"note":"Check the code stamped on the case against Clark's code list. Confirm with the seller or a 944 specialist which clutch and torque tube it needs with your engine.","u":true,"lead":4},{"id":"import-a-2wd-audi-01e","ph":"p1","sys":"drive","tag":"source","title":"Import a 2WD Audi 01E from Europe","hrs":4,"lo":600,"hi":1500,"t":["t01e"],"note":"Forum reports say the US only got the quattro 01E. The Rennlist builder paid about 500 euro shipped from Germany for a TDI unit. Allow for customs and freight damage.","u":true,"lead":8},{"id":"feasibility-review-before-buying-anything","ph":"p1","sys":"drive","tag":"check","title":"Feasibility review before buying anything for the C5 transaxle","hrs":4,"lo":0,"hi":0,"t":["tc5"],"note":"The Corvette's gearbox and differential sit at the rear on their own torque tube. The only documented 944 conversion needed reworked rear suspension. Talk to someone who has done it before committing.","u":true},{"id":"buy-a-complete-c5-drivetrain","ph":"p1","sys":"drive","tag":"source","title":"Buy a complete C5 drivetrain: transaxle, torque tube, shifter, axles","hrs":6,"lo":2500,"hi":5000,"t":["tc5"],"u":true,"lead":6},{"id":"put-the-car-on-stands","ph":"p2","sys":"body","tag":"restore","title":"Put the car on stands safely","hrs":1,"lo":0,"hi":80,"k":"shop-manual/body-07.htm"},{"id":"bag-tag-and-photograph-every","ph":"p2","sys":"plan","tag":"restore","title":"Bag, tag and photograph every part as it comes off","hrs":10,"lo":40,"hi":120},{"id":"pull-the-engine-and-transaxle","ph":"p2","sys":"eng","tag":"restore","title":"Pull the engine and transaxle","hrs":10,"lo":0,"hi":150,"k":"shop-manual/eng-01.htm"},{"id":"remove-the-torque-tube","ph":"p2","sys":"drive","tag":"restore","title":"Remove the torque tube","hrs":4,"lo":0,"hi":0,"k":"shop-manual/trans-05.htm"},{"id":"sell-the-original-engine-and","ph":"p2","sys":"eng","tag":"source","title":"Sell the original engine and parts you won't reuse","hrs":3,"lo":-1500,"hi":-400,"e":["ls","k07"],"note":"Offsets the swap. Negative cost = money back. The Sell list above shows what to set aside.","o":"sell"},{"id":"sell-the-original-944-transaxle","ph":"p2","sys":"drive","tag":"source","title":"Sell the original 944 transaxle","hrs":2,"lo":-900,"hi":-300,"t":["t951","t01e","tc5"],"note":"Negative cost = money back. Clean it, photograph the code on the case and note the mileage.","o":"sell"},{"id":"label-bag-and-photograph-the","ph":"p2","sys":"eng","tag":"restore","title":"Label, bag and photograph the original engine's parts for storage","hrs":4,"lo":20,"hi":80,"e":["ls","k07"],"note":"Keep the DME, AFM, harness, injectors, distributor and every bracket together with the engine. Future you will thank you.","o":"keep"},{"id":"restore-the-original-2-5","ph":"p6","sys":"eng","tag":"restore","title":"Restore the original 2.5: timing and balance belts, rollers, tensioner","hrs":6,"lo":250,"hi":500,"k":"shop-manual/eng-05.htm","e":["ls","k07"],"o":"keep"},{"id":"original-2-5-water-pump","ph":"p6","sys":"eng","tag":"restore","title":"Original 2.5: water pump and thermostat","hrs":3,"lo":150,"hi":350,"k":"shop-manual/cool-07.htm","e":["ls","k07"],"o":"keep"},{"id":"original-2-5-cam-crank","ph":"p6","sys":"eng","tag":"restore","title":"Original 2.5: cam, crank and balance shaft seals, oil cooler seals","hrs":5,"lo":60,"hi":200,"k":"shop-manual/lube-08.htm","e":["ls","k07"],"o":"keep"},{"id":"original-2-5-head-gasket","ph":"p6","sys":"eng","tag":"restore","title":"Original 2.5: head gasket and valve job if compression or leak-down was low","hrs":10,"lo":400,"hi":1200,"k":"shop-manual/cyl-01.htm","e":["ls","k07"],"note":"Only if the baseline test showed a problem.","u":true,"o":"keep"},{"id":"pickle-the-original-engine-for","ph":"p6","sys":"eng","tag":"restore","title":"Pickle the original engine for storage: fog the cylinders, seal openings, drain coolant","hrs":3,"lo":40,"hi":120,"e":["ls","k07"],"note":"Store it on a stand or pallet, covered, somewhere dry. Turn the crank by hand a few times a year.","o":"keep"},{"id":"original-944-transaxle-fluid-seals","ph":"p7","sys":"drive","tag":"restore","title":"Original 944 transaxle: fluid, seals and shift linkage bushings, then store","hrs":5,"lo":100,"hi":350,"k":"shop-manual/trans-06.htm","t":["t951","t01e","tc5"],"o":"keep"},{"id":"original-flywheel-and-clutch-inspect","ph":"p7","sys":"drive","tag":"restore","title":"Original flywheel and clutch: inspect and store with the engine","hrs":2,"lo":0,"hi":60,"k":"shop-manual/clutch-03.htm","e":["ls"],"o":"keep"},{"id":"store-the-dme-afm-and","ph":"p8","sys":"elec","tag":"restore","title":"Store the DME, AFM and engine harness dry and labelled","hrs":1,"lo":0,"hi":30,"k":"shop-manual/dme-05.htm","e":["ls","k07"],"o":"keep"},{"id":"record-part-numbers-and-where","ph":"p10","sys":"plan","tag":"check","title":"Record part numbers and where the original parts are stored","hrs":1,"lo":0,"hi":0,"e":["ls","k07"],"note":"Goes in your notes and the build report. Matching-numbers parts add value when the car is sold.","o":"keep"},{"id":"strip-the-interior-seats-carpet","ph":"p2","sys":"int","tag":"restore","title":"Strip the interior: seats, carpet, dash","hrs":8,"lo":0,"hi":0,"k":"shop-manual/body-24.htm"},{"id":"label-and-remove-the-main","ph":"p2","sys":"elec","tag":"restore","title":"Label and remove the main harness","hrs":6,"lo":0,"hi":30},{"id":"media-blast-or-strip-map","ph":"p3","sys":"body","tag":"restore","title":"Media blast or strip; map all rust","hrs":12,"lo":600,"hi":2500},{"id":"repair-the-battery-tray-area","ph":"p3","sys":"body","tag":"restore","title":"Repair the battery tray area","hrs":8,"lo":60,"hi":600,"k":"shop-manual/body-06.htm","note":"The classic 944 rust spot. Check the floor under it too."},{"id":"floors-sills-rear-hatch-seal","ph":"p3","sys":"body","tag":"restore","title":"Floors, sills, rear hatch seal area: cut and weld rust","hrs":20,"lo":200,"hi":2000,"u":true},{"id":"nose-panel-off-for-access","ph":"p3","sys":"body","tag":"restore","title":"Nose panel off for access, then refit","hrs":3,"lo":0,"hi":40,"k":"shop-manual/body-09.htm"},{"id":"sunroof-service-gears-seals-and","ph":"p3","sys":"body","tag":"restore","title":"Sunroof: service gears, seals and drains","hrs":4,"lo":40,"hi":250,"k":"shop-manual/body-03.htm"},{"id":"headlight-motors-clean-lube-test","ph":"p3","sys":"body","tag":"restore","title":"Headlight motors: clean, lube, test","hrs":3,"lo":0,"hi":120,"k":"shop-manual/elect-21.htm"},{"id":"trim-tunnel-firewall-or-crossmember","ph":"p3","sys":"body","tag":"fab","title":"Trim tunnel, firewall or crossmember for the swap (per kit instructions)","hrs":6,"lo":0,"hi":300,"e":["ls","k07"],"note":"The G-Force LS kit says some crossmembers need slight clearancing. 07K builds report custom work around the sump and strut towers.","u":true},{"id":"rework-rear-suspension-pickups-and","ph":"p3","sys":"body","tag":"fab","title":"Rework rear suspension pickups and transaxle cradle for the C5 unit","hrs":40,"lo":1500,"hi":6000,"t":["tc5"],"u":true},{"id":"pick-and-confirm-paint-code","ph":"p4","sys":"paint","tag":"restore","title":"Pick and confirm paint code","hrs":1,"lo":0,"hi":0,"k":"shop-manual/body-02.htm"},{"id":"prep-prime-block-sand-and","ph":"p4","sys":"paint","tag":"restore","title":"Prep, prime, block sand and paint","hrs":60,"lo":3000,"hi":12000,"k":"shop-manual/body-21.htm"},{"id":"stone-guard-and-seam-sealer","ph":"p4","sys":"paint","tag":"restore","title":"Stone guard and seam sealer","hrs":4,"lo":60,"hi":200,"k":"shop-manual/body-20.htm"},{"id":"rebuild-or-replace-front-control","ph":"p5","sys":"susp","tag":"restore","title":"Rebuild or replace front control arms","hrs":5,"lo":250,"hi":900,"k":"shop-manual/susp-10.htm"},{"id":"struts-and-shocks","ph":"p5","sys":"susp","tag":"restore","title":"Struts and shocks","hrs":6,"lo":300,"hi":1200,"k":"shop-manual/susp-02.htm"},{"id":"torsion-bars-remove-inspect-re","ph":"p5","sys":"susp","tag":"restore","title":"Torsion bars: remove, inspect, re-index","hrs":8,"lo":0,"hi":400,"k":"shop-manual/susp-06.htm"},{"id":"front-and-rear-wheel-bearings","ph":"p5","sys":"susp","tag":"restore","title":"Front and rear wheel bearings","hrs":6,"lo":100,"hi":400,"k":"shop-manual/susp-08.htm"},{"id":"sway-bars-and-bushings","ph":"p5","sys":"susp","tag":"restore","title":"Sway bars and bushings","hrs":3,"lo":80,"hi":300,"k":"shop-manual/susp-12.htm"},{"id":"steering-rack-rebuild-or-replace","ph":"p5","sys":"steer","tag":"restore","title":"Steering rack rebuild or replace","hrs":6,"lo":150,"hi":700,"k":"shop-manual/steer-03.htm"},{"id":"master-cylinder-calipers-rotors-pads","ph":"p5","sys":"brake","tag":"restore","title":"Master cylinder, calipers, rotors, pads, lines","hrs":10,"lo":500,"hi":1800,"k":"shop-manual/brake-06.htm"},{"id":"parking-brake-adjust","ph":"p5","sys":"brake","tag":"restore","title":"Parking brake adjust","hrs":1,"lo":0,"hi":40,"k":"shop-manual/brake-05.htm"},{"id":"upgrade-brakes-and-springs-for","ph":"p5","sys":"brake","tag":"restore","title":"Upgrade brakes and springs for V8 power","hrs":8,"lo":800,"hi":3000,"e":["ls"],"note":"Common advice for V8 cars; 951 or 968 brake parts are typical. The G-Force kit leaves room for a BMW hydroboost adapter.","u":true},{"id":"machine-shop-inspect-bores-crank","ph":"p6","sys":"eng","tag":"restore","title":"Machine shop: inspect bores, crank, head","hrs":4,"lo":500,"hi":2500,"e":["stock"]},{"id":"head-valve-job-cam-seals","ph":"p6","sys":"eng","tag":"restore","title":"Head: valve job, cam seals, new head gasket","hrs":10,"lo":400,"hi":1200,"k":"shop-manual/cyl-01.htm","e":["stock"]},{"id":"timing-and-balance-shaft-belts","ph":"p6","sys":"eng","tag":"restore","title":"Timing and balance shaft belts, rollers, tensioner","hrs":6,"lo":250,"hi":500,"k":"shop-manual/eng-05.htm","e":["stock"],"note":"The 944's most important job. Clark's ENG-04 covers why."},{"id":"water-pump","ph":"p6","sys":"eng","tag":"restore","title":"Water pump","hrs":3,"lo":120,"hi":300,"k":"shop-manual/cool-07.htm","e":["stock"]},{"id":"oil-cooler-seals-front-crank","ph":"p6","sys":"eng","tag":"restore","title":"Oil cooler seals, front crank and balance shaft seals","hrs":5,"lo":60,"hi":200,"k":"shop-manual/lube-01.htm","e":["stock"]},{"id":"oil-pan-gasket-and-oil","ph":"p6","sys":"eng","tag":"restore","title":"Oil pan gasket and oil pump check","hrs":4,"lo":60,"hi":350,"k":"shop-manual/lube-06.htm","e":["stock"]},{"id":"engine-mounts","ph":"p6","sys":"eng","tag":"restore","title":"Engine mounts","hrs":3,"lo":150,"hi":350,"k":"shop-manual/eng-12.htm","e":["stock"]},{"id":"injectors-cleaned-and-flow-tested","ph":"p6","sys":"eng","tag":"restore","title":"Injectors cleaned and flow tested","hrs":2,"lo":80,"hi":200,"k":"shop-manual/fuel-12.htm","e":["stock"]},{"id":"refresh-the-ls-on-a","ph":"p6","sys":"eng","tag":"restore","title":"Refresh the LS on a stand: rear main, oil pump, timing chain, water pump, knock sensors","hrs":14,"lo":400,"hi":1200,"e":["ls"],"note":"Gen III knock sensors sit in the valley under the intake: easy now, miserable later."},{"id":"refresh-the-07k-on-a","ph":"p6","sys":"eng","tag":"restore","title":"Refresh the 07K on a stand: timing chains and tensioners, seals, water pump","hrs":12,"lo":300,"hi":900,"e":["k07"],"note":"The 07K's chains are on the flywheel end, so this is far easier with the engine out.","u":true},{"id":"fit-the-oil-pan-and","ph":"p6","sys":"eng","tag":"fab","title":"Fit the oil pan and remote oil filter; check crossmember clearance","hrs":4,"lo":0,"hi":250,"e":["ls"]},{"id":"engine-mounts-for-the-07k","ph":"p6","sys":"eng","tag":"fab","title":"Engine mounts for the 07K (adapted Audi mounts or vendor parts)","hrs":10,"lo":200,"hi":900,"e":["k07"],"note":"Iroz Motorsport made mounts and a sump for Audi installs; 944 parts may differ.","u":true},{"id":"check-sump-clearance-custom-pan","ph":"p6","sys":"eng","tag":"fab","title":"Check sump clearance; custom pan if needed","hrs":6,"lo":0,"hi":800,"e":["k07"],"u":true},{"id":"intake-and-exhaust-manifold-that","ph":"p6","sys":"eng","tag":"fab","title":"Intake and exhaust manifold that clear strut towers and steering","hrs":12,"lo":300,"hi":1500,"e":["k07"],"u":true},{"id":"power-steering-custom-bracket-and","ph":"p6","sys":"steer","tag":"fab","title":"Power steering: custom bracket and pulley, or electric pump","hrs":6,"lo":150,"hi":700,"e":["k07"],"u":true},{"id":"headers-and-exhaust-that-clear","ph":"p6","sys":"eng","tag":"swap","title":"Headers and exhaust that clear the steering shaft","hrs":6,"lo":800,"hi":2000,"e":["ls"],"note":"G-Force sells long-tube headers made to clear the 944 steering shaft."},{"id":"test-fit-the-engine-with","ph":"p6","sys":"eng","tag":"swap","title":"Test-fit the engine with the kit's mounts and spacers","hrs":6,"lo":0,"hi":0,"e":["ls"]},{"id":"clutch-pressure-plate-master-and","ph":"p7","sys":"drive","tag":"restore","title":"Clutch, pressure plate, master and slave","hrs":6,"lo":350,"hi":900,"k":"shop-manual/clutch-01.htm","e":["stock"]},{"id":"torque-tube-bearings-and-coupler","ph":"p7","sys":"drive","tag":"restore","title":"Torque tube bearings and coupler","hrs":6,"lo":150,"hi":450,"k":"shop-manual/trans-05.htm"},{"id":"transaxle-fluid-seals-shift-linkage","ph":"p7","sys":"drive","tag":"restore","title":"Transaxle: fluid, seals, shift linkage bushings","hrs":6,"lo":100,"hi":400,"k":"shop-manual/trans-06.htm","t":["t944","t951"]},{"id":"consider-a-limited-slip-or","ph":"p7","sys":"drive","tag":"restore","title":"Consider a limited-slip or rebuild while it's out","hrs":8,"lo":500,"hi":2500,"k":"shop-manual/trans-04.htm","t":["t944","t951"],"u":true},{"id":"cv-joints-and-boots","ph":"p7","sys":"drive","tag":"restore","title":"CV joints and boots","hrs":4,"lo":100,"hi":500,"k":"shop-manual/susp-01.htm","t":["t944","t951"]},{"id":"bellhousing-adapter-gm-slave-and","ph":"p7","sys":"drive","tag":"swap","title":"Bellhousing adapter, GM slave and remote bleeder","hrs":5,"lo":0,"hi":0,"e":["ls"],"t":["t944","t951","t01e"]},{"id":"bellhousing-modify-a-vw-bellhousing","ph":"p7","sys":"drive","tag":"fab","title":"Bellhousing: modify a VW bellhousing to the 944 torque tube (or adapter plate)","hrs":16,"lo":300,"hi":1800,"e":["k07"],"note":"A Rennlist commenter says the 07K clutch is the same diameter as the 944's, so a 944 disc with a 07K pressure plate may work. Verify before ordering.","u":true},{"id":"machine-a-torque-tube-coupler","ph":"p7","sys":"drive","tag":"fab","title":"Machine a torque tube coupler for the 01E input","hrs":12,"lo":250,"hi":1800,"t":["t01e"],"note":"One builder pressed a 944 coupler into a 4140 piece bolted to an Audi S4 clutch hub. A shop quoted $1,800; the builder later sold a $250 version plus hubs.","u":true},{"id":"01e-axles-left-side-about","ph":"p7","sys":"drive","tag":"fab","title":"01E axles: left side about 0.5 in shorter; 944 flanges bolt on","hrs":6,"lo":300,"hi":1200,"t":["t01e"],"u":true},{"id":"01e-shifter-enlarge-the-shaft","ph":"p7","sys":"drive","tag":"fab","title":"01E shifter: enlarge the shaft hole, shorten the 944 rod about 5 in","hrs":6,"lo":0,"hi":150,"k":"shop-manual/trans-07.htm","t":["t01e"],"u":true},{"id":"01e-transaxle-mounts-early-or","ph":"p7","sys":"drive","tag":"fab","title":"01E transaxle mounts (early or late 944 mount with side plates)","hrs":4,"lo":0,"hi":200,"t":["t01e"]},{"id":"custom-torque-tube-length-and","ph":"p7","sys":"drive","tag":"fab","title":"Custom torque tube length and front mount for the C5 tube","hrs":20,"lo":500,"hi":2500,"t":["tc5"],"u":true},{"id":"custom-half-shafts-for-the","ph":"p7","sys":"drive","tag":"fab","title":"Custom half shafts for the C5 transaxle","hrs":6,"lo":800,"hi":2000,"t":["tc5"],"u":true},{"id":"fuel-pump-strainer-and-filter","ph":"p8","sys":"fuel","tag":"restore","title":"Fuel pump, strainer and filter","hrs":4,"lo":150,"hi":400,"k":"shop-manual/fuel-10.htm"},{"id":"fuel-pressure-regulator-and-lines","ph":"p8","sys":"fuel","tag":"restore","title":"Fuel pressure regulator and lines","hrs":3,"lo":80,"hi":300,"k":"shop-manual/fuel-07.htm","e":["stock"]},{"id":"raise-fuel-pressure-for-the","ph":"p8","sys":"fuel","tag":"swap","title":"Raise fuel pressure for the LS (about 58 psi) and check pump flow","hrs":5,"lo":150,"hi":500,"k":"shop-manual/fuel-04.htm","e":["ls"],"u":true},{"id":"fuel-system-for-the-07k","ph":"p8","sys":"fuel","tag":"swap","title":"Fuel system for the 07K: pressure, rail fittings","hrs":4,"lo":100,"hi":400,"k":"shop-manual/fuel-04.htm","e":["k07"],"u":true},{"id":"radiator-thermostat-fans-coolant-bleed","ph":"p8","sys":"cool","tag":"restore","title":"Radiator, thermostat, fans, coolant bleed","hrs":5,"lo":200,"hi":600,"k":"shop-manual/cool-04.htm","e":["stock"]},{"id":"bigger-aluminum-radiator-electric-fans","ph":"p8","sys":"cool","tag":"swap","title":"Bigger aluminum radiator, electric fans, new hose routing","hrs":8,"lo":400,"hi":1200,"k":"shop-manual/cool-04.htm","e":["ls","k07"],"u":true},{"id":"battery-grounds-alternator-starter","ph":"p8","sys":"elec","tag":"restore","title":"Battery, grounds, alternator, starter","hrs":5,"lo":200,"hi":700,"k":"shop-manual/elect-15.htm"},{"id":"gauges-cluster-lights-odometer-gears","ph":"p8","sys":"elec","tag":"restore","title":"Gauges, cluster lights, odometer gears","hrs":6,"lo":30,"hi":250,"k":"shop-manual/elect-19.htm"},{"id":"dme-relay-o2-sensor-dme","ph":"p8","sys":"elec","tag":"restore","title":"DME relay, O2 sensor, DME checks","hrs":3,"lo":60,"hi":250,"k":"shop-manual/fuel-05.htm","e":["stock"]},{"id":"ls-harness-and-ecu-plug","ph":"p8","sys":"elec","tag":"swap","title":"LS harness and ECU (plug-and-play harness, tuned GM ECU or aftermarket)","hrs":10,"lo":800,"hi":2500,"e":["ls"],"note":"Wire the 944 cluster's tach, temp, oil pressure and speedo. The 944 tach expects a 4-cylinder signal: set the ECU's tach output or add an adapter.","u":true},{"id":"07k-ecu-tuned-stock-motronic","ph":"p8","sys":"elec","tag":"swap","title":"07K ECU: tuned stock Motronic or standalone (VEMS plug-and-play uses the 07K harness)","hrs":10,"lo":750,"hi":1500,"e":["k07"],"note":"Sort the immobilizer, and convert the 5-cylinder tach signal for the 944 cluster.","u":true},{"id":"speedo-signal-from-the-01e","ph":"p8","sys":"elec","tag":"swap","title":"Speedo signal from the 01E (2-wire sensor to 3-wire 944, pull-up resistor)","hrs":2,"lo":0,"hi":20,"k":"shop-manual/elect-19.htm","t":["t01e"],"u":true},{"id":"heater-core-and-hvac-flaps","ph":"p8","sys":"cool","tag":"restore","title":"Heater core and HVAC flaps","hrs":6,"lo":100,"hi":400,"k":"shop-manual/hvac-03.htm"},{"id":"dash-crack-repair-or-replace","ph":"p9","sys":"int","tag":"restore","title":"Dash: crack repair or replace","hrs":8,"lo":100,"hi":1200,"k":"shop-manual/body-24.htm"},{"id":"seats-carpet-headliner","ph":"p9","sys":"int","tag":"restore","title":"Seats, carpet, headliner","hrs":16,"lo":500,"hi":3000},{"id":"door-panels-handles-windows","ph":"p9","sys":"int","tag":"restore","title":"Door panels, handles, windows","hrs":6,"lo":50,"hi":400,"k":"shop-manual/body-11.htm"},{"id":"steering-wheel","ph":"p9","sys":"int","tag":"restore","title":"Steering wheel","hrs":1,"lo":0,"hi":400,"k":"shop-manual/body-25.htm"},{"id":"stereo-and-speakers","ph":"p9","sys":"int","tag":"restore","title":"Stereo and speakers","hrs":4,"lo":100,"hi":800,"k":"shop-manual/elect-03.htm"},{"id":"install-engine-and-transaxle","ph":"p10","sys":"eng","tag":"restore","title":"Install engine and transaxle","hrs":10,"lo":0,"hi":0,"k":"shop-manual/eng-02.htm","e":["stock"]},{"id":"install-the-swap-engine-transaxle","ph":"p10","sys":"eng","tag":"swap","title":"Install the swap engine, transaxle and torque tube","hrs":14,"lo":0,"hi":0,"e":["ls","k07"]},{"id":"fill-fluids-prime-oil-first","ph":"p10","sys":"plan","tag":"check","title":"Fill fluids, prime oil, first start","hrs":3,"lo":150,"hi":350,"k":"shop-manual/eng-17.htm"},{"id":"break-in-bleed-brakes-and","ph":"p10","sys":"plan","tag":"check","title":"Break-in, bleed brakes and clutch, check for leaks","hrs":4,"lo":0,"hi":60,"k":"shop-manual/brake-01.htm"},{"id":"tune-base-map-idle-datalog","ph":"p10","sys":"plan","tag":"check","title":"Tune: base map, idle, datalog","hrs":6,"lo":300,"hi":1200,"e":["ls","k07"],"u":true},{"id":"alignment","ph":"p10","sys":"plan","tag":"check","title":"Alignment","hrs":2,"lo":120,"hi":250,"k":"shop-manual/susp-15.htm"},{"id":"emissions-or-referee-inspection-and","ph":"p10","sys":"plan","tag":"check","title":"Emissions or referee inspection and registration update","hrs":3,"lo":50,"hi":300,"e":["ls","k07"],"u":true},{"id":"shakedown-100-easy-miles-then","ph":"p10","sys":"plan","tag":"check","title":"Shakedown: 100 easy miles, then re-torque and recheck","hrs":4,"lo":0,"hi":0}],"sell":[{"n":"Engine long block (2.5 8V)","q":"porsche 944 2.5 engine","lo":300,"hi":900,"w":"e"},{"n":"DME computer","q":"porsche 944 dme","lo":75,"hi":250,"w":"e"},{"n":"Air flow meter (AFM)","q":"porsche 944 air flow meter","lo":50,"hi":150,"w":"e"},{"n":"Fuel injectors, rail and pressure regulator","q":"porsche 944 fuel injectors rail","lo":50,"hi":150,"w":"e"},{"n":"Intake manifold and throttle body","q":"porsche 944 intake manifold","lo":50,"hi":200,"w":"e"},{"n":"Distributor cap, rotor and reference/speed sensors","q":"porsche 944 reference sensor","lo":30,"hi":100,"w":"e"},{"n":"Engine wiring harness","q":"porsche 944 engine wiring harness","lo":50,"hi":200,"w":"e"},{"n":"Exhaust manifold and downpipe","q":"porsche 944 exhaust manifold","lo":50,"hi":200,"w":"e"},{"n":"Catalytic converter","q":"porsche 944 catalytic converter","lo":50,"hi":250,"w":"e","u":true,"note":"Some states restrict selling used converters. Check your rules first."},{"n":"Alternator and starter","q":"porsche 944 alternator","lo":40,"hi":150,"w":"e"},{"n":"A/C compressor","q":"porsche 944 ac compressor","lo":30,"hi":120,"w":"e"},{"n":"Power steering pump","q":"porsche 944 power steering pump","lo":40,"hi":120,"w":"k07","note":"The LS kit reuses it, so only sell it with the 07K."},{"n":"Radiator and cooling fans","q":"porsche 944 radiator","lo":50,"hi":180,"w":"e"},{"n":"Flywheel, clutch and slave cylinder","q":"porsche 944 flywheel","lo":75,"hi":300,"w":"e"},{"n":"Engine mounts and brackets","q":"porsche 944 engine mount","lo":20,"hi":80,"w":"e"},{"n":"944 transaxle","q":"porsche 944 transaxle","lo":300,"hi":900,"w":"t"},{"n":"Half shafts (CV axles)","q":"porsche 944 cv axle","lo":50,"hi":150,"w":"tc"},{"n":"Torque tube","q":"porsche 944 torque tube","lo":150,"hi":400,"w":"tc5"}]};
/* ---------- Restoration plan: a start-to-finish job list, with drivetrain swap options ----------
   S.car.plan = {e, tr, done:{jobId:ts}}. Jobs added to Project carry t.rp = job id, so ticking either place counts. */
const RP_TAG={restore:"Restore",source:"Source",swap:"Swap",fab:"Fabricate",check:"Check"};
const RP_LV={ok:"Good match",warn:"Works, with caveats",expert:"Expert fabrication",no:"Not recommended"};
const RP_SHORT={stock:"Stock 2.5",ls:"LS V8",k07:"VW 07K",t944:"944",t951:"951 Turbo",t01e:"Audi 01E",tc5:"C5 Vette"};
let rpOpen=null;
/* Reading the plan never changes S.car (the account copy would then differ from what was saved); only taps save it. */
function rpState(){ const o=S.car&&S.car.plan&&typeof S.car.plan==="object"&&!Array.isArray(S.car.plan)?S.car.plan:{};
  const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
  return {e:RP_SHORT[o.e]&&RP.engines.some(x=>x.id===o.e)?o.e:"stock", tr:RP_SHORT[o.tr]&&RP.trans.some(x=>x.id===o.tr)?o.tr:"t944", o:o.o==="keep"?"keep":"sell", done:obj(o.done), sold:obj(o.sold)}; }
function rpSave(p){ S.car.plan={e:p.e,tr:p.tr,o:p.o,done:p.done,sold:p.sold}; save("car"); }
function rpJobs(p){ return RP.tasks.filter(t=>(!t.e||t.e.includes(p.e))&&(!t.t||t.t.includes(p.tr))&&(!t.o||t.o===p.o)); }
const rpSwapping=p=>p.e!=="stock"||p.tr!=="t944";
const rpSellKey=x=>x.n.toLowerCase().replace(/[^a-z0-9]+/g,"-");
function rpSellList(p){ const es=p.e!=="stock", ts=p.tr!=="t944";
  return RP.sell.filter(x=>x.w==="e"?es:x.w==="k07"?p.e==="k07":x.w==="t"?ts:x.w==="tc"?(p.tr==="t01e"||p.tr==="tc5"):x.w==="tc5"?p.tr==="tc5":false); }
function rpOrigPanel(p){
  if(!rpSwapping(p)) return "";
  const what=(p.e!=="stock"?"2.5 engine":"")+(p.e!=="stock"&&p.tr!=="t944"?" and ":"")+(p.tr!=="t944"?"944 transaxle":"");
  const oj=rpJobs(p).filter(t=>t.o), notIn=oj.filter(t=>!rpTask(t.id)&&!rpDone(p,t));
  const head='<div class="rppick"><span class="lbl2">Your original '+esc(what)+'</span><div class="chips">'+
    '<button class="chip" type="button" aria-pressed="'+(p.o==="keep")+'" data-rpo="keep">Keep and restore</button>'+
    '<button class="chip" type="button" aria-pressed="'+(p.o==="sell")+'" data-rpo="sell">Sell to fund the build</button></div></div>';
  const add=notIn.length?'<div><button class="btn small" type="button" data-rpoadd>'+ICON.plus+'Add '+notIn.length+' '+(p.o==="keep"?'restore and storage':'selling')+' job'+(notIn.length===1?'':'s')+' to Project</button></div>':'<p class="fine" style="margin:0">'+(oj.length?'These jobs are already in your project.':'')+'</p>';
  if(p.o==="keep") return '<div class="panel"><h3>Original parts</h3><div class="pad col">'+head+
    '<p class="fine" style="margin:0">'+oj.length+' jobs to restore, store and record your original parts are added to the phases below, so the car can go back to stock later. Original, matching parts also add value when the car is sold.</p>'+add+'</div></div>';
  const xs=rpSellList(p); let lo=0,hi=0,sold=0; xs.forEach(x=>{lo+=x.lo;hi+=x.hi;if(p.sold[rpSellKey(x)])sold++;});
  return '<div class="panel"><h3>Original parts<small>'+sold+' / '+xs.length+' sold</small></h3><div class="pad col">'+head+
    '<p class="fine" style="margin:0">Set these aside as they come off and sell them on eBay. Rough total '+rpMoney(lo,hi)+'. These are guesses: tap eBay sold prices to see what each really goes for.</p></div>'+
    '<ul class="rows">'+xs.map(x=>{ const k=rpSellKey(x), on=!!p.sold[k];
      return '<li class="task rpjob'+(on?' done':'')+'"><button class="check" type="button" role="checkbox" aria-checked="'+on+'" data-rpsold="'+esc(k)+'" aria-label="Mark sold"><span></span></button>'+
        '<div class="body"><span class="t">'+esc(x.n)+'</span><span class="chiprow">'+(x.u?'<span class="rpverify">Verify</span>':'')+'<span class="rpmeta">about '+rpMoney(x.lo,x.hi)+'</span>'+
        '<a class="rpebay" href="https://www.ebay.com/sch/i.html?_nkw='+encodeURIComponent(x.q)+'&amp;LH_Sold=1&amp;LH_Complete=1" target="_blank" rel="noopener">eBay sold prices</a></span>'+
        (x.note?'<span class="fine">'+esc(x.note)+'</span>':'')+'</div></li>'; }).join("")+'</ul>'+
    '<div class="pad">'+add+'</div></div>';
}
const rpIsSwap=t=>!!((t.e&&!t.e.includes("stock"))||(t.t&&!t.t.includes("t944")));
const rpTask=id=>(S.tasks||[]).find(x=>x&&x.rp===id);
function rpDone(p,t){ const k=rpTask(t.id); return k?!!k.done:!!p.done[t.id]; }
const rpUsd=n=>(n<0?"-$":"$")+Math.abs(Math.round(n)).toLocaleString("en-US");
const rpMoney=(lo,hi)=>lo===hi?rpUsd(lo):rpUsd(lo)+"–"+rpUsd(hi);
function rpRow(p,t){
  const done=rpDone(p,t), it=t.k&&itemFor(t.k), inProj=!!rpTask(t.id);
  return '<li class="task rpjob'+(done?' done':'')+'">'+
    '<button class="check" type="button" role="checkbox" aria-checked="'+done+'" data-rptick="'+esc(t.id)+'" aria-label="Mark done"><span></span></button>'+
    '<div class="body"><span class="t">'+esc(t.title)+'</span>'+
    '<span class="chiprow"><span class="rptag rp-'+t.tag+'">'+RP_TAG[t.tag]+'</span>'+(t.u?'<span class="rpverify">Verify</span>':'')+
      (it?'<button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span><span class="code">'+esc(it.code)+'</span> '+esc(it.title)+'</span></button>':'')+
      '<span class="rpmeta">'+t.hrs+' h · '+rpMoney(t.lo,t.hi)+(t.lead?' · ~'+t.lead+' wk lead':'')+'</span></span>'+
    (t.note?'<details class="rpnote"><summary>Notes</summary><p>'+esc(t.note)+'</p></details>':'')+'</div>'+
    (inProj?'<span class="rpin">In project</span>':'<button class="btn small" type="button" data-rpadd="'+esc(t.id)+'">'+ICON.plus+'Project</button>')+'</li>';
}
function rpPicker(p){
  const c=RP.combo[p.e+"|"+p.tr];
  return '<div class="panel"><h3>Drivetrain</h3><div class="pad col">'+
    '<div class="rppick"><span class="lbl2">Engine</span><div class="chips">'+RP.engines.map(x=>'<button class="chip" type="button" aria-pressed="'+(x.id===p.e)+'" data-rpe="'+x.id+'">'+RP_SHORT[x.id]+'</button>').join("")+'</div></div>'+
    '<div class="rppick"><span class="lbl2">Gearbox</span><div class="chips">'+RP.trans.map(x=>'<button class="chip" type="button" aria-pressed="'+(x.id===p.tr)+'" data-rptr="'+x.id+'">'+RP_SHORT[x.id]+'<span class="rpdot rpl-'+RP.combo[p.e+"|"+x.id].lv+'" aria-hidden="true"></span></button>').join("")+'</div></div>'+
    '<p class="rpcombo"><span class="rplv rpl-'+c.lv+'">'+RP_LV[c.lv]+'</span> '+esc(RP.engines.find(x=>x.id===p.e).name)+' + '+esc(RP.trans.find(x=>x.id===p.tr).name)+'. '+esc(c.note)+'</p>'+
    (S.car.model&&S.car.model!=="8v"?'<p class="fine">This plan is written for the 8-valve 944. Some jobs differ on your model.</p>':'')+
  '</div></div>';
}
function rpSummary(p,jobs){
  let hrs=0,lo=0,hi=0; jobs.forEach(t=>{hrs+=t.hrs;lo+=t.lo;hi+=t.hi;});
  const d=jobs.filter(t=>rpDone(p,t)).length, pct=jobs.length?Math.round(d/jobs.length*100):0;
  return {hrs,lo,hi,d,pct,sw:jobs.filter(rpIsSwap).length,u:jobs.filter(t=>t.u).length};
}
function planCard(){ try{ return planCardInner(); }catch(e){ return '<div class="panel"><h3>Restoration plan</h3><p class="pad fine">The plan couldn\'t be shown here ('+esc(e&&e.message||e)+'). Your jobs are safe.</p></div>'; } }
function planCardInner(){
  const p=rpState(), jobs=rpJobs(p), s=rpSummary(p,jobs);
  return '<div class="panel"><h3>Restoration plan<small>'+s.d+' / '+jobs.length+'</small></h3><div class="pad col">'+
    '<p style="margin:0">'+esc(RP_SHORT[p.e])+' + '+esc(RP_SHORT[p.tr])+' · '+jobs.length+' jobs in '+RP.phases.length+' phases, start to finish.</p>'+
    '<div class="bar" aria-hidden="true"><i style="width:'+s.pct+'%"></i></div>'+
    '<div><a class="btn primary" href="#plan">Open the plan</a></div></div></div>';
}
function viewPlan(){
  const p=rpState(), jobs=rpJobs(p), s=rpSummary(p,jobs);
  const open=jobs.filter(t=>!rpDone(p,t));
  const lead=open.filter(t=>t.lead).sort((a,b)=>b.lead-a.lead), next=open.filter(t=>!t.lead).slice(0,5);
  const cur=(next[0]||open[0]||jobs[jobs.length-1]||{}).ph;
  if(rpOpen===null) rpOpen=cur||"";
  const list=xs=>'<ul class="rows">'+xs.map(t=>rpRow(p,t)).join("")+'</ul>';
  const phases=RP.phases.map((ph,i)=>{ const xs=jobs.filter(t=>t.ph===ph.id); if(!xs.length) return "";
    const d=xs.filter(t=>rpDone(p,t)).length, sw=xs.filter(rpIsSwap).length, isOpen=rpOpen===ph.id, notIn=xs.filter(t=>!rpTask(t.id)&&!rpDone(p,t)).length;
    return '<div class="panel rpphase'+(ph.id===cur?' now':'')+'"><button class="rphead" type="button" data-rpph="'+ph.id+'" aria-expanded="'+isOpen+'">'+
      '<span class="rpn">'+(i+1)+'</span><span class="rpname"><span>'+esc(ph.name)+(ph.id===cur?' <em>Now</em>':'')+'</span><span class="bar" aria-hidden="true"><i style="width:'+Math.round(d/xs.length*100)+'%"></i></span></span>'+
      '<span class="rpcount">'+d+'/'+xs.length+(sw?'<b>+'+sw+' swap</b>':'')+'</span></button>'+
      (isOpen?list(xs)+(notIn?'<div class="pad"><button class="btn small" type="button" data-rpphadd="'+ph.id+'">'+ICON.plus+'Add '+notIn+' to Project</button></div>':''):'')+'</div>';
  }).join("");
  return '<section class="view">'+
    '<div class="vhead"><div><p class="eyebrow">Project</p><h2 class="sec">Restoration plan</h2></div><a class="btn small" href="#project">'+ICON.back+'Project</a></div>'+
    '<p class="fine" style="margin:0">A start-to-finish list for a full restoration. Pick a drivetrain and the plan adds the jobs to buy, rebuild and fit those parts, in order. Jobs marked <span class="rpverify">Verify</span> come from builder forums and vendor pages: check them before you buy. Hours and costs are rough guesses.</p>'+
    rpPicker(p)+rpOrigPanel(p)+
    '<div class="rpstats"><div><b>'+jobs.length+'</b><span>jobs</span></div><div><b class="sw">'+s.sw+'</b><span>swap jobs</span></div><div><b>'+s.hrs+'</b><span>hours</span></div><div><b class="vf">'+s.u+'</b><span>to verify</span></div></div>'+
    '<div class="bar" aria-hidden="true"><i style="width:'+s.pct+'%"></i></div><p class="fine" style="margin:0">'+s.d+' of '+jobs.length+' done · rough cost '+rpMoney(s.lo,s.hi)+'</p>'+
    (lead.length?'<div class="panel rporder"><h3>Order now<small>'+lead.length+'</small></h3><p class="fine pad" style="margin:0;padding-bottom:0">Long-lead parts. Teardown, body and paint fill the wait.</p>'+list(lead)+'</div>':'')+
    (next.length?'<div class="panel"><h3>Next jobs<small>'+next.length+'</small></h3>'+list(next)+'</div>':'<div class="empty"><strong>Every job in the plan is done</strong>Time to drive it.</div>')+
    '<h3 class="rpsec">All phases</h3>'+phases+
    '<p class="fine">Swap sources: G-Force Performance LS944 kit information, and Rennlist build threads for the Audi 01E, VW 07K and Corvette transaxle conversions. Your state\'s emissions rules decide whether a swap is legal on the road.</p>'+
    creditLine()+
  '</section>';
}
function rpAdd(t){ const p=rpState(); addTask(t.title,t.k||null); const k=S.tasks[S.tasks.length-1]; k.rp=t.id; if(p.done[t.id]){ k.done=true; k.doneAt=p.done[t.id]; } save("tasks"); }
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-rpe],[data-rptr],[data-rptick],[data-rpadd],[data-rpph],[data-rpphadd],[data-rpo],[data-rpoadd],[data-rpsold]"); if(!t) return;
  const p=rpState(), y=window.scrollY, re=()=>{ render(); window.scrollTo(0,y); };
  if(t.dataset.rpe||t.dataset.rptr){ if(t.dataset.rpe) p.e=t.dataset.rpe; else p.tr=t.dataset.rptr; rpOpen=null; rpSave(p); re(); return; }
  if(t.dataset.rpo){ p.o=t.dataset.rpo==="keep"?"keep":"sell"; rpSave(p); re(); return; }
  if(t.hasAttribute("data-rpoadd")){ const xs=rpJobs(p).filter(x=>x.o&&!rpTask(x.id)&&!rpDone(p,x)); xs.forEach(rpAdd); toast("Added "+xs.length+" job"+(xs.length===1?"":"s")+" to your project"); re(); return; }
  if(t.dataset.rpsold){ p.sold=Object.assign({},p.sold); const k=t.dataset.rpsold; if(p.sold[k]) delete p.sold[k]; else p.sold[k]=Date.now(); rpSave(p); re(); return; }
  if(t.dataset.rpph){ rpOpen=rpOpen===t.dataset.rpph?"":t.dataset.rpph; re(); return; }
  const job=id=>RP.tasks.find(x=>x.id===id);
  if(t.dataset.rptick){ const id=t.dataset.rptick, k=rpTask(id);
    if(k){ k.done=!k.done; delete k.autoDone; k.doneAt=k.done?Date.now():null; save("tasks"); }
    else { p.done=Object.assign({},p.done); if(p.done[id]) delete p.done[id]; else p.done[id]=Date.now(); rpSave(p); }
    re(); return; }
  if(t.dataset.rpadd){ const j=job(t.dataset.rpadd); if(j&&!rpTask(j.id)){ rpAdd(j); toast("Added to your project"); } re(); return; }
  if(t.dataset.rpphadd){ const xs=rpJobs(p).filter(x=>x.ph===t.dataset.rpphadd&&!rpTask(x.id)&&!rpDone(p,x)); xs.forEach(rpAdd); toast("Added "+xs.length+" jobs to your project"); re(); return; }
},true);
function currentTab(){const h=location.hash.replace("#","");return ["manual","site","saved","project","garage","settings","plan"].includes(h)?h:(S.ui.tab||"manual")}
function render(){
  const q=$("#q").value.trim(), tab=currentTab();
  document.querySelectorAll("nav.tabs a").forEach(a=>a.setAttribute("aria-current",a.dataset.tab===(tab==="plan"?"project":tab)&&!q&&!current?"page":"false"));
  $("#qclear").hidden=!q;
  $("#carchip").textContent=carLabel();
  const bn=$("#buildName"); if(bn && document.activeElement!==bn) bn.value=S.car.name||""; applyNameColor();
  let html;
  if(!loaded) html='<div class="loading">Loading the shop manual…</div>';
  else if(current) html=viewReader(current.key,current.anchor);
  else if(q) html=viewSearch(q);
  else { try{ html=tab==="site"?viewSite():tab==="saved"?viewSaved():tab==="project"?viewProject():tab==="plan"?viewPlan():tab==="garage"?viewGarage():tab==="settings"?viewSettings():viewManual(); }
    catch(err){ console.error(err); html='<section class="view"><div class="empty"><strong>This page hit a problem</strong>Your data is safe. Please send this line to the developer: <code>'+esc(tab+": "+(err&&err.message||err))+'</code></div></section>'; } }
  if(loaded&&!S.car.setup&&!current&&!q) html=viewSetup();
  document.documentElement.classList.toggle("in-setup",loaded&&!S.car.setup&&!current&&!q);
  $("#main").innerHTML=html;
  const sw=$("#syncwrap"); if(sw) sw.replaceWith(syncEl());
  if(current){ wireReader(); wireSteps(current.key); if(pendingFind){ const f=pendingFind; pendingFind=null; setTimeout(()=>findInDoc(f),40); } }
  fillStrips();
  checkAch();
}
function softRender(k){
  const ta=$("#noteText");
  if(ta && document.activeElement===ta) return;
  const y=window.scrollY; render(); window.scrollTo(0,y);
}
function openPage(key,anchor){
  const it=itemFor(key);
  if(it.kind==="file"){ window.open(PDF_BASE+key,"_blank","noopener"); visit(key); return; }
  if(current&&current.key===key&&anchor){ scrollToAnchor(anchor); return; }
  backStack.push({key:current?current.key:null,anchor:current?current.anchor:null,y:window.scrollY,q:$("#q").value});
  current={key,anchor:anchor||null};
  try{ history.pushState({cg:backStack.length},""); }catch(e){}
  visit(key);
  render();
  if(anchor) setTimeout(()=>scrollToAnchor(anchor),30); else window.scrollTo(0,0);
}
function goBack(fromPop){
  const prev=backStack.pop();
  if(!prev){ current=null; render(); return; }
  current=prev.key?{key:prev.key,anchor:prev.anchor}:null;
  if(prev.q!=null) $("#q").value=prev.q;
  render(); window.scrollTo(0,prev.y||0);
  if(!fromPop){ try{ history.back(); }catch(e){} }
}
window.addEventListener("popstate",()=>{
  if(ignorePop){ ignorePop=false; return; }          // the viewer's own history entry being removed
  if(viewer){ closeViewer(true); return; }            // Back closes the photo first
  if(backStack.length) goBack(true);
});
function scrollToAnchor(a){
  const el=document.getElementById("a-"+a)||document.getElementById(a);
  if(el){ const y=el.getBoundingClientRect().top+window.scrollY-130; window.scrollTo({top:y}); }
}
function wireReader(){
  const key=current.key;
  if(IS_TV) document.querySelectorAll("#doc img").forEach(img=>{ img.tabIndex=0; });
  document.querySelectorAll("#doc img").forEach(img=>img.addEventListener("error",()=>{
    const src=img.getAttribute("src")||"";
    if(src.startsWith("content/")) img.src=LIVE+src.slice(8); // fall back to the live site if a local copy is missing
  },{once:true}));
  const ta=$("#noteText"); if(!ta) return;
  ta.value=S.notes[key]||"";
  let nt;
  ta.addEventListener("input",()=>{ clearTimeout(nt); $("#noteSaved").textContent=""; nt=setTimeout(()=>{ const v=ta.value; if(v.trim()) S.notes[key]=v; else delete S.notes[key]; save("notes"); $("#noteSaved").textContent="Saved"; },500); });
  $("#toProject").onclick=()=>{ const it=itemFor(key); addTask(it.site?it.title:fullTitle(it),key); toast("Added to your project"); const y=window.scrollY; render(); window.scrollTo(0,y); };
  $("#toNotes").onclick=()=>{ $("#notesBox").scrollIntoView({block:"center"}); ta.focus({preventScroll:true}); };
}
/* ---------- Photo viewer: pinch/drag on touch, wheel on desktop, remote arrows on TV ---------- */
let viewer=null;
function zoom(src,alt,cap){
  if(viewer) closeViewer(true);
  const z=document.createElement("div"); z.className="zoom"; z.setAttribute("role","dialog"); z.setAttribute("aria-modal","true"); z.setAttribute("aria-label",alt||"Photo");
  z.innerHTML='<div class="zstage"><img alt=""></div>'+
    '<div class="zbar zbar-x" aria-hidden="true"><i></i></div><div class="zbar zbar-y" aria-hidden="true"><i></i></div>'+
    '<div class="zctl"><button type="button" class="zb" data-z="out" aria-label="Zoom out">−</button>'+
    '<input type="range" class="zr" min="0" max="100" value="0" aria-label="Zoom">'+
    '<button type="button" class="zb" data-z="in" aria-label="Zoom in">+</button>'+
    '<button type="button" class="zb zfit" data-z="fit">Fit</button>'+
    '<button type="button" class="zb zx" data-z="close" aria-label="Close">×</button></div>'+
    (cap?'<p class="zcap">'+esc(cap)+'</p>':'')+'<p class="zhint">'+(IS_TV?'Arrows move the photo · OK zooms in · Back closes':'Pinch or double-tap to zoom · drag to move')+'</p>';
  const stage=z.querySelector(".zstage"), img=z.querySelector("img"), range=z.querySelector(".zr");
  const barX=z.querySelector(".zbar-x i"), barY=z.querySelector(".zbar-y i");
  img.alt=alt||""; img.draggable=false;
  document.body.appendChild(z); document.body.style.overflow="hidden";
  const v={z,stage,img,range,scale:1,fit:1,min:1,max:4,tx:0,ty:0,w:0,h:0,pushed:false};
  viewer=v;
  // map slider 0..100 to min..max on a log scale so each step feels even
  const toPos=s=>Math.round(100*Math.log(s/v.min)/Math.log(v.max/v.min));
  const fromPos=p=>v.min*Math.pow(v.max/v.min,p/100);
  function clamp(){
    const W=stage.clientWidth,H=stage.clientHeight, iw=v.w*v.scale, ih=v.h*v.scale;
    v.tx = iw<=W ? (W-iw)/2 : Math.min(0,Math.max(W-iw,v.tx));
    v.ty = ih<=H ? (H-ih)/2 : Math.min(0,Math.max(H-ih,v.ty));
  }
  function apply(){
    clamp();
    img.style.transform="translate("+v.tx+"px,"+v.ty+"px) scale("+v.scale+")";
    range.value=toPos(v.scale);
    const W=stage.clientWidth,H=stage.clientHeight, iw=v.w*v.scale, ih=v.h*v.scale;
    z.classList.toggle("zoomed", iw>W+1||ih>H+1);
    barX.parentNode.hidden = iw<=W+1; barY.parentNode.hidden = ih<=H+1;
    if(iw>W+1){ barX.style.width=(100*W/iw)+"%"; barX.style.left=(100*-v.tx/iw)+"%"; }
    if(ih>H+1){ barY.style.height=(100*H/ih)+"%"; barY.style.top=(100*-v.ty/ih)+"%"; }
  }
  function zoomTo(s,cx,cy){ // keep the point under (cx,cy) fixed
    s=Math.min(v.max,Math.max(v.min,s));
    const W=stage.clientWidth,H=stage.clientHeight; if(cx==null){cx=W/2;cy=H/2;}
    const ix=(cx-v.tx)/v.scale, iy=(cy-v.ty)/v.scale;
    v.scale=s; v.tx=cx-ix*s; v.ty=cy-iy*s; apply();
  }
  function setup(){
    v.w=img.naturalWidth||img.width||300; v.h=img.naturalHeight||img.height||200;
    img.style.width=v.w+"px"; img.style.height=v.h+"px";
    const W=stage.clientWidth,H=stage.clientHeight;
    v.fit=Math.min(W/v.w,H/v.h); v.min=v.fit; v.max=Math.max(v.fit*6,4);
    v.scale=v.fit; v.tx=(W-v.w*v.fit)/2; v.ty=(H-v.h*v.fit)/2; apply();
  }
  v.zoomTo=zoomTo; v.apply=apply; v.setup=setup;
  img.onload=setup; img.src=src; if(img.complete&&img.naturalWidth) setup();
  v.onResize=()=>setup(); window.addEventListener("resize",v.onResize);

  // touch and mouse: one pointer drags, two pointers pinch
  const pts=new Map(); let pinch=null, lastTap=0, moved=false;
  stage.addEventListener("pointerdown",e=>{ stage.setPointerCapture(e.pointerId); pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); moved=false;
    if(pts.size===2){ const [a,b]=[...pts.values()]; pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:v.scale}; } });
  stage.addEventListener("pointermove",e=>{ const p=pts.get(e.pointerId); if(!p) return;
    const r=stage.getBoundingClientRect();
    if(pts.size===1){ v.tx+=e.clientX-p.x; v.ty+=e.clientY-p.y; if(Math.abs(e.clientX-p.x)+Math.abs(e.clientY-p.y)>2) moved=true; p.x=e.clientX; p.y=e.clientY; apply(); }
    else if(pts.size===2&&pinch){ p.x=e.clientX; p.y=e.clientY; const [a,b]=[...pts.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y); moved=true;
      zoomTo(pinch.s*d/pinch.d,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top); } });
  const up=e=>{ pts.delete(e.pointerId); if(pts.size<2) pinch=null;
    if(e.type==="pointerup"&&pts.size===0&&!moved){ const now=Date.now(); const r=stage.getBoundingClientRect();
      if(now-lastTap<320){ lastTap=0; zoomTo(v.scale>v.fit*1.05?v.fit:Math.max(v.fit*2.5,1),e.clientX-r.left,e.clientY-r.top); } else lastTap=now; } };
  stage.addEventListener("pointerup",up); stage.addEventListener("pointercancel",up);
  stage.addEventListener("wheel",e=>{ e.preventDefault(); const r=stage.getBoundingClientRect(); zoomTo(v.scale*Math.exp(-e.deltaY*0.0015),e.clientX-r.left,e.clientY-r.top); },{passive:false});
  range.addEventListener("input",()=>zoomTo(fromPos(+range.value)));
  z.querySelector(".zctl").addEventListener("click",e=>{ const b=e.target.closest("[data-z]"); if(!b) return;
    const a=b.dataset.z; if(a==="in") zoomTo(v.scale*1.5); else if(a==="out") zoomTo(v.scale/1.5); else if(a==="fit") zoomTo(v.fit); else closeViewer(); });
  try{ history.pushState({cgZoom:1},""); v.pushed=true; }catch(e){}
  setTimeout(()=>{ (IS_TV?z:z.querySelector(".zx")).focus({preventScroll:true}); },30);
  z.tabIndex=-1;
}
function closeViewer(fromPop){
  const v=viewer; if(!v) return;
  viewer=null; v.z.remove(); document.body.style.overflow=""; window.removeEventListener("resize",v.onResize);
  if(v.pushed && !fromPop){ ignorePop=true; try{ history.back(); }catch(e){ ignorePop=false; } }
}
let ignorePop=false;
function viewerKey(e){
  const v=viewer; if(!v) return false;
  const W=v.stage.clientWidth,H=v.stage.clientHeight, step=0.18;
  const k=e.key;
  if(k==="Escape"||k==="Backspace"&&IS_TV){ closeViewer(); return true; }
  if(e.target===v.range && !IS_TV && (k==="ArrowLeft"||k==="ArrowRight")) return false;
  if(k==="ArrowLeft"){ v.tx+=W*step; v.apply(); return true; }
  if(k==="ArrowRight"){ v.tx-=W*step; v.apply(); return true; }
  if(k==="ArrowUp"){ v.ty+=H*step; v.apply(); return true; }
  if(k==="ArrowDown"){ v.ty-=H*step; v.apply(); return true; }
  if(k==="+"||k==="="||k==="ChannelUp"||k==="MediaFastForward"||k==="PageUp"){ v.zoomTo(v.scale*1.5); return true; }
  if(k==="-"||k==="ChannelDown"||k==="MediaRewind"||k==="PageDown"){ v.zoomTo(v.scale/1.5); return true; }
  if((k==="Enter"||k===" ") && (IS_TV || e.target===v.z)){ // OK on the remote: step through zoom levels, then back to fit
    if(v.scale>=v.max*0.99) v.zoomTo(v.fit); else v.zoomTo(Math.max(v.scale*2,v.fit*2)); return true; }
  return false;
}

/* ---------- Actions ---------- */
function toggleFav(k){ const i=S.favs.indexOf(k); if(i>=0) S.favs.splice(i,1); else S.favs.unshift(k); save("favs"); }
function visit(k){ S.recent=S.recent.filter(r=>r.k!==k); S.recent.unshift({k,at:Date.now()}); S.recent=S.recent.slice(0,40); save("recent"); }
function uidMake(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function addTask(text,k){ S.tasks.push({id:uidMake(),text:String(text).slice(0,200),k:k||null,done:false,at:Date.now()}); save("tasks"); }

document.addEventListener("click",e=>{
  const vis=e.target.closest("a[data-visit]");
  if(vis){ visit(vis.dataset.visit); return; }
  const docLink=e.target.closest("#doc a[data-p]");
  if(docLink){ e.preventDefault(); openPage(docLink.dataset.p, docLink.dataset.a); return; }
  const docImg=e.target.closest("#doc img");
  if(docImg && !e.target.closest("a")){ zoom(docImg.src,docImg.alt); return; }
  const t=e.target.closest("[data-open],[data-fav],[data-cat],[data-toggle],[data-del],[data-starter],[data-back],[data-tab-go],#addAllStarter,#clearRecent,#carchip");
  if(!t) return;
  if(t.hasAttribute("data-back")){ goBack(false); return; }
  if(t.dataset.open){ openPage(t.dataset.open); return; }
  if(t.dataset.fav){ const k=t.dataset.fav; toggleFav(k); const y=window.scrollY; render(); window.scrollTo(0,y); toast(isFav(k)?"Saved":"Removed from saved"); return; }
  if(t.dataset.cat){ S.ui.cat=t.dataset.cat; lsSet("ui",S.ui); render(); window.scrollTo({top:0}); return; }
  if(t.dataset.tabGo){ current=null; backStack.length=0; $("#q").value=""; if(location.hash==="#"+t.dataset.tabGo) render(); else location.hash="#"+t.dataset.tabGo; window.scrollTo(0,0); return; }
  if(t.dataset.toggle){ const tk=S.tasks.find(x=>x.id===t.dataset.toggle); if(tk){ tk.done=!tk.done; delete tk.autoDone; tk.doneAt=tk.done?Date.now():null; save("tasks"); const y=window.scrollY; render(); window.scrollTo(0,y); } return; }
  if(t.dataset.del){ const i=S.tasks.findIndex(x=>x.id===t.dataset.del); if(i>=0){ const [gone]=S.tasks.splice(i,1); save("tasks"); render(); toast("Deleted “"+gone.text.slice(0,40)+"”",()=>{ S.tasks.splice(i,0,gone); save("tasks"); render(); }); } return; }
  if(t.dataset.starter){ const s=STARTER.find(x=>x[0]===t.dataset.starter); if(s){ addTask(s[0],s[1]); const y=window.scrollY; render(); window.scrollTo(0,y); } return; }
  if(t.id==="addAllStarter"){ STARTER.filter(([txt])=>!S.tasks.some(x=>x.text===txt)).forEach(([txt,k])=>addTask(txt,k)); render(); toast("Added the common 944 jobs"); return; }
  if(t.id==="clearRecent"){ const old=S.recent; S.recent=[]; save("recent"); render(); toast("History cleared",()=>{S.recent=old;save("recent");render()}); return; }
  if(t.id==="carchip"){ current=null; backStack.length=0; $("#q").value=""; if(location.hash!=="#settings") location.hash="#settings"; else render(); window.scrollTo(0,0); return; }
});
document.addEventListener("submit",e=>{
  if(e.target.id==="addTask"){ e.preventDefault(); const v=$("#taskText").value.trim(); if(!v) return; addTask(v,null); render(); const i=$("#taskText"); if(i) i.focus(); }
});
document.addEventListener("change",e=>{
  if(e.target.id==="carYear"){ S.car.year=+e.target.value; save("car"); render(); }
  if(e.target.id==="carModel"){ S.car.model=e.target.value; save("car"); render(); }
  if(e.target.id==="buildName"){ S.car.name=e.target.value.trim().slice(0,60); e.target.value=S.car.name; save("car"); }
  if(e.target.id==="fitOnly"){ S.car.fitOnly=e.target.checked; save("car"); render(); }
});
document.addEventListener("keydown",e=>{
  if(viewer){ if(viewerKey(e)) e.preventDefault(); return; }
  if(e.target.id==="buildName" && (e.key==="Enter"||e.key==="Escape")){ if(e.key==="Escape") e.target.value=S.car.name||""; e.target.blur(); return; }
  if(e.key==="Enter" && e.target.matches && e.target.matches("#doc img")){ zoom(e.target.src,e.target.alt); }
});
let qt; $("#q").addEventListener("input",()=>{ clearTimeout(qt); qt=setTimeout(()=>{ current=null; backStack.length=0; render(); window.scrollTo({top:0}); },150) });
$("#qclear").onclick=()=>{ $("#q").value=""; render(); $("#q").focus(); };
window.addEventListener("hashchange",()=>{ if(lbHash()) return; S.ui.tab=currentTab(); lsSet("ui",S.ui); current=null; backStack.length=0; $("#q").value=""; render(); window.scrollTo({top:0}); });
document.querySelectorAll("nav.tabs a").forEach(a=>a.addEventListener("click",()=>{ if(location.hash==="#"+a.dataset.tab){ current=null; backStack.length=0; $("#q").value=""; render(); window.scrollTo(0,0); } }));

/* ---------- Boot ---------- */
let loaded=false;
render();
Promise.all([
  fetch("data/pages.json").then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }),
  fetch("data/files.json").then(r=>r.ok?r.json():[]).catch(()=>[]),
  fetch("data/prices.json").then(r=>r.ok?r.json():{}).catch(()=>({}))
]).then(([p,f,pr])=>{
  PAGES=p; FILES=new Set(f); PRICES=pr||{}; buildIndex(); loaded=true;
  $("#q").placeholder="Search "+Object.keys(PAGES).length+" pages, codes, notes";
  render();
  if(IS_TV){ const c=document.querySelector(".chip,[data-open]"); if(c) c.focus(); }
  lbHash();
}).catch(()=>{ $("#main").innerHTML='<div class="empty"><strong>The manual didn\'t load</strong>Check your connection and reload. Once the app is installed, it works offline.</div>'; });
initSync();
applyScale();
applyGarage();
applyTheme();
phLoadCounts().then(()=>{ if(loaded&&(currentTab()==="project"||currentTab()==="garage")&&!current) { const y=window.scrollY; render(); window.scrollTo(0,y); } });
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost") && !window.claude && !IN_APP){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
})();
