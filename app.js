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
let PAGES = {}, FILES = new Set();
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
const KEYS=["favs","recent","notes","tasks","car"];
const DEF={favs:[],recent:[],notes:{},tasks:[],car:{model:"8v",year:1988,fitOnly:false},ui:{tab:"manual",cat:"engine"}};
const S=JSON.parse(JSON.stringify(DEF));
function lsGet(k){try{const v=localStorage.getItem("cg944:"+k);return v?JSON.parse(v):null}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem("cg944:"+k,JSON.stringify(v))}catch(e){}}
[...KEYS,"ui"].forEach(k=>{const v=lsGet(k); if(v!=null) S[k]=v;});
if(!S.car||typeof S.car!=="object") S.car=JSON.parse(JSON.stringify(DEF.car));

/* ---------- Optional account sync (only inside a Claude artifact) ---------- */
let db=null, uid=null, sync="local";
const dirty={}, inflight={}, again={}, timers={};
function setSync(s){ sync=s; const el=document.getElementById("syncline"); if(el) el.replaceWith(syncEl()); }
function save(k){
  lsSet(k,S[k]);
  if(!db) return;
  dirty[k]=true; clearTimeout(timers[k]); timers[k]=setTimeout(()=>flush(k), k==="notes"?900:400);
}
async function flush(k){
  if(!db) return;
  if(inflight[k]){again[k]=true;return}
  inflight[k]=true;
  try{ await db.doc("data/users/"+uid+"/"+k).set({v:S[k],at:Date.now()}); if(sync!=="ok") setSync("ok"); }
  catch(e){ if(e&&e.code==="invalid_argument"){db=null;setSync("local")} else if(e&&e.code==="unavailable"){ again[k]=true } else { setSync("warn") } }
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
        if(!snap.metadata.fromCache){ clearTimeout(t); if(sync!=="ok") setSync("ok"); }
        if(snap.exists){
          const v=snap.data().v;
          if(JSON.stringify(v)!==JSON.stringify(S[k])){ S[k]=v; lsSet(k,v); softRender(k); }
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
 link:'<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const MODEL_NAME={"8v":"944 · 8V","16v":"944 S · 16V","turbo":"944 Turbo"};
function carLabel(){return "'"+String(S.car.year).slice(2)+" "+MODEL_NAME[S.car.model]}
function fits(it){
  const t=it.tags||{}, c=S.car;
  if(t.other) return {ok:false,why:"This catalog covers a different model."};
  if(t.turbo && c.model!=="turbo") return {ok:false,why:"Turbo (951) only."};
  if(t.v16 && c.model!=="16v") return {ok:false,why:"16-valve cars (944 S, S2) only."};
  if(t.na && c.model==="turbo") return {ok:false,why:"Normally aspirated cars only."};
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
    (S.car.fitOnly?'<p class="lede">Showing only pages that fit your '+esc(carLabel())+'. Change this under Project.</p>':'')+
    '<div class="groups">'+panels.map(p=>'<div class="panel"><h3>'+esc(p.name)+'<small>'+p.items.length+'</small></h3><ul class="rows">'+p.items.map(i=>rowHTML(i)).join("")+'</ul></div>').join("")+'</div>'+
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
    '<div class="groups">'+SITE.map(s=>'<div class="panel"><h3>'+esc(s.name)+'<small>'+s.items.length+'</small></h3><ul class="rows">'+s.items.map(([t,p])=>rowHTML(ITEMS.find(i=>i.site&&i.key===p&&i.title===t)||itemFor(p))).join("")+'</ul></div>').join("")+'</div>'+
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
    '<div class="body"><span class="t">'+esc(t.text)+'</span>'+(it?'<button class="linkchip" type="button" data-open="'+esc(it.key)+'">'+ICON.link+'<span>'+(it.code?'<span class="code">'+esc(it.code)+'</span> ':'')+esc(fullTitle(it))+'</span></button>':'')+(t.done&&t.doneAt?'<span style="font-size:12px;color:var(--muted)">Done '+esc(new Date(t.doneAt).toLocaleDateString())+'</span>':'')+'</div>'+
    '<button class="iconbtn" type="button" data-del="'+esc(t.id)+'" aria-label="Delete job">'+ICON.x+'</button></li>'};
  const starterLeft=STARTER.filter(([txt])=>!T.some(t=>t.text===txt));
  const years=[];for(let y=1982;y<=1991;y++)years.push(y);
  return '<section class="view">'+
    '<div><p class="eyebrow">Restoration</p><h2 class="sec">Project</h2></div>'+
    '<div class="progress"><div class="nums"><span class="big">'+done+'<span style="color:var(--muted);font-size:22px"> / '+T.length+'</span></span><span id="syncwrap"></span></div><div class="bar" aria-hidden="true"><i style="width:'+pct+'%"></i></div><span style="font-size:13px;color:var(--muted)">'+(T.length?pct+'% of jobs done':'Add the jobs you plan to do on the car')+'</span></div>'+
    '<form class="addrow" id="addTask"><input id="taskText" type="text" placeholder="Add a job, e.g. Replace hatch seal" aria-label="New job" maxlength="200"><button class="btn primary" type="submit">'+ICON.plus+'Add</button></form>'+
    '<div class="groups">'+
      '<div class="panel"><h3>To do<small>'+open.length+'</small></h3>'+(open.length?'<ul class="rows">'+open.map(taskRow).join("")+'</ul>':'<p style="margin:0;padding:14px;color:var(--muted)">'+(T.length?'All jobs done. Nice work.':'No jobs yet.')+'</p>')+'</div>'+
      (closed.length?'<div class="panel"><h3>Done<small>'+closed.length+'</small></h3><ul class="rows">'+closed.map(taskRow).join("")+'</ul></div>':'')+
      (starterLeft.length?'<div class="panel"><h3>Common 944 jobs<small>'+starterLeft.length+'</small></h3><p style="margin:0;padding:10px 14px;color:var(--muted);font-size:13.5px;border-bottom:1px solid var(--line)">Typical items on an 8-valve 944 restoration, each linked to its procedure. Add the ones you need.</p><ul class="rows">'+starterLeft.map(([txt,k])=>{const it=itemFor(k);return '<li class="row"><button class="main" type="button" data-open="'+esc(k)+'"><span class="t">'+esc(txt)+'</span><span class="s"><span class="code">'+esc(it.code)+'</span><span>'+esc(it.title)+'</span></span></button><button class="btn small" type="button" data-starter="'+esc(txt)+'">'+ICON.plus+'Add</button></li>'}).join("")+'</ul><div style="padding:10px 14px;border-top:1px solid var(--line)"><button class="btn small" type="button" id="addAllStarter">Add all '+starterLeft.length+'</button></div></div>':'')+
      '<div class="panel"><h3>My car</h3><div style="padding:14px;display:flex;flex-direction:column;gap:12px"><div class="form">'+
        '<label for="carYear">Model year<select id="carYear">'+years.map(y=>'<option'+(y===S.car.year?' selected':'')+'>'+y+'</option>').join("")+'</select></label>'+
        '<label for="carModel">Model<select id="carModel">'+Object.keys(MODEL_NAME).map(m=>'<option value="'+m+'"'+(m===S.car.model?' selected':'')+'>'+MODEL_NAME[m]+'</option>').join("")+'</select></label>'+
        '<label class="toggle" for="fitOnly"><input type="checkbox" id="fitOnly"'+(S.car.fitOnly?' checked':'')+'> Hide pages that don\'t apply to my car</label>'+
      '</div><p style="margin:0;font-size:13px;color:var(--muted)">Pages for other models (Turbo-only, 16V-only, pre-1985.5) are dimmed, or hidden if you tick the box.</p></div></div>'+
    '</div>'+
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
  const m={ok:["ok","Synced to your Claude account"],connecting:["","Connecting…"],warn:["warn","Can't reach your account; saved on this device"],device:["ok","Saved on this device"],local:["","Saved on this device"]}[sync]||["","Saved on this device"];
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
  return '<section class="view"><div><p class="eyebrow">Search</p><h2 class="sec">'+res.length+' result'+(res.length===1?'':'s')+'</h2></div>'+
    (res.length?'<div class="panel"><ul class="rows">'+res.slice(0,80).map(r=>rowHTML(r.it,{crumb:true,hl:terms,snip:r.snip})).join("")+'</ul></div>'
      :'<div class="empty"><strong>Nothing matches “'+esc(q)+'”</strong>Try a part name like “water pump”, a section code like “eng-05”, or a word from one of your notes.</div>')+
  '</section>';
}
function viewReader(key,anchor){
  const pg=PAGES[key], it=itemFor(key);
  if(!pg) return '<section class="reader"><div class="rbar"><button class="back" type="button" data-back>'+ICON.back+'Back</button></div><div class="empty"><strong>'+esc(it.title)+' isn\'t in the offline copy</strong>'+(it.wip?'Clark\'s Garage lists this page but it was never written.':'Open it on the live site instead.')+'</div><a class="btn" href="'+esc(LIVE+key)+'" target="_blank" rel="noopener">'+ICON.ext+'Open on clarks-garage.com</a></section>';
  const f=fits(it), inTasks=S.tasks.some(t=>t.k===key), last=S.recent.find(r=>r.k===key);
  const crumb=it.site?"Site"+(it.group?" · "+it.group:""):"Shop Manual · "+it.catName+(it.group?" › "+it.group:"");
  return '<section class="reader">'+
    '<div class="rbar"><button class="back" type="button" data-back>'+ICON.back+'Back</button></div>'+
    '<div class="crumb">'+(it.code?'<span class="code">'+esc(it.code)+'</span>':'')+'<span>'+esc(crumb)+'</span></div>'+
    '<h2 class="title">'+esc(cleanTitle(pg.h1||pg.t).replace(/^[A-Z]+-\d+,\s*/,""))+'</h2>'+
    (f.ok?'':'<div class="fit no">Probably not for your '+esc(carLabel())+'. '+esc(f.why)+'</div>')+
    '<div class="actions">'+
      '<button class="btn small'+(isFav(key)?' on':'')+'" type="button" data-fav="'+esc(key)+'" aria-pressed="'+isFav(key)+'">'+ICON.star+(isFav(key)?'Saved':'Save')+'</button>'+
      '<button class="btn small" type="button" id="toProject"'+(inTasks?' disabled':'')+'>'+ICON.plus+(inTasks?'In project':'Add to project')+'</button>'+
      '<button class="btn small" type="button" id="toNotes">'+ICON.note+'My notes'+((S.notes[key]||"").trim()?' •':'')+'</button>'+
    '</div>'+
    '<article class="doc" id="doc">'+pg.html+'</article>'+
    '<div class="notes" id="notesBox"><label class="lbl" for="noteText">My notes <span class="saved" id="noteSaved"></span></label>'+
    '<textarea id="noteText" placeholder="Torque specs, part numbers, what you found on your car…"></textarea></div>'+
    '<p class="src">From <a href="'+esc(LIVE+key)+'" target="_blank" rel="noopener">clarks-garage.com/'+esc(key)+'</a>. © Clark Fletcher / Clark\'s Garage, used with permission.'+(last?' You last opened this '+esc(ago(last.at))+'.':'')+'</p>'+
  '</section>';
}

/* ---------- Navigation ---------- */
let current=null; // {key, anchor} when reading a page
const backStack=[];
function currentTab(){const h=location.hash.replace("#","");return ["manual","site","saved","project"].includes(h)?h:(S.ui.tab||"manual")}
function render(){
  const q=$("#q").value.trim(), tab=currentTab();
  document.querySelectorAll("nav.tabs a").forEach(a=>a.setAttribute("aria-current",a.dataset.tab===tab&&!q&&!current?"page":"false"));
  $("#qclear").hidden=!q;
  $("#carchip").textContent=carLabel();
  const bn=$("#buildName"); if(bn && document.activeElement!==bn) bn.value=S.car.name||"";
  let html;
  if(!loaded) html='<div class="loading">Loading the shop manual…</div>';
  else if(current) html=viewReader(current.key,current.anchor);
  else if(q) html=viewSearch(q);
  else html=tab==="site"?viewSite():tab==="saved"?viewSaved():tab==="project"?viewProject():viewManual();
  $("#main").innerHTML=html;
  const sw=$("#syncwrap"); if(sw) sw.replaceWith(syncEl());
  if(current) wireReader();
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
function zoom(src,alt){
  if(viewer) closeViewer(true);
  const z=document.createElement("div"); z.className="zoom"; z.setAttribute("role","dialog"); z.setAttribute("aria-modal","true"); z.setAttribute("aria-label",alt||"Photo");
  z.innerHTML='<div class="zstage"><img alt=""></div>'+
    '<div class="zbar zbar-x" aria-hidden="true"><i></i></div><div class="zbar zbar-y" aria-hidden="true"><i></i></div>'+
    '<div class="zctl"><button type="button" class="zb" data-z="out" aria-label="Zoom out">−</button>'+
    '<input type="range" class="zr" min="0" max="100" value="0" aria-label="Zoom">'+
    '<button type="button" class="zb" data-z="in" aria-label="Zoom in">+</button>'+
    '<button type="button" class="zb zfit" data-z="fit">Fit</button>'+
    '<button type="button" class="zb zx" data-z="close" aria-label="Close">×</button></div>'+
    '<p class="zhint">'+(IS_TV?'Arrows move the photo · OK zooms in · Back closes':'Pinch or double-tap to zoom · drag to move')+'</p>';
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
  if(t.dataset.toggle){ const tk=S.tasks.find(x=>x.id===t.dataset.toggle); if(tk){ tk.done=!tk.done; tk.doneAt=tk.done?Date.now():null; save("tasks"); const y=window.scrollY; render(); window.scrollTo(0,y); } return; }
  if(t.dataset.del){ const i=S.tasks.findIndex(x=>x.id===t.dataset.del); if(i>=0){ const [gone]=S.tasks.splice(i,1); save("tasks"); render(); toast("Deleted “"+gone.text.slice(0,40)+"”",()=>{ S.tasks.splice(i,0,gone); save("tasks"); render(); }); } return; }
  if(t.dataset.starter){ const s=STARTER.find(x=>x[0]===t.dataset.starter); if(s){ addTask(s[0],s[1]); const y=window.scrollY; render(); window.scrollTo(0,y); } return; }
  if(t.id==="addAllStarter"){ STARTER.filter(([txt])=>!S.tasks.some(x=>x.text===txt)).forEach(([txt,k])=>addTask(txt,k)); render(); toast("Added the common 944 jobs"); return; }
  if(t.id==="clearRecent"){ const old=S.recent; S.recent=[]; save("recent"); render(); toast("History cleared",()=>{S.recent=old;save("recent");render()}); return; }
  if(t.id==="carchip"){ current=null; backStack.length=0; $("#q").value=""; if(location.hash!=="#project") location.hash="#project"; else render(); setTimeout(()=>{const el=$("#carYear"); if(el){el.scrollIntoView({block:"center"}); el.focus();}},80); return; }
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
window.addEventListener("hashchange",()=>{ S.ui.tab=currentTab(); lsSet("ui",S.ui); current=null; backStack.length=0; $("#q").value=""; render(); window.scrollTo({top:0}); });
document.querySelectorAll("nav.tabs a").forEach(a=>a.addEventListener("click",()=>{ if(location.hash==="#"+a.dataset.tab){ current=null; backStack.length=0; $("#q").value=""; render(); window.scrollTo(0,0); } }));

/* ---------- Boot ---------- */
let loaded=false;
render();
Promise.all([
  fetch("data/pages.json").then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }),
  fetch("data/files.json").then(r=>r.ok?r.json():[]).catch(()=>[])
]).then(([p,f])=>{
  PAGES=p; FILES=new Set(f); buildIndex(); loaded=true;
  $("#q").placeholder="Search "+Object.keys(PAGES).length+" pages, codes, notes";
  render();
  if(IS_TV){ const c=document.querySelector(".chip,[data-open]"); if(c) c.focus(); }
}).catch(()=>{ $("#main").innerHTML='<div class="empty"><strong>The manual didn\'t load</strong>Check your connection and reload. Once the app is installed, it works offline.</div>'; });
initSync();
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost") && !window.claude && !IN_APP){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
})();
