import{r as i,j as e,c as kt}from"./vendor-B4Lmo-tP.js";import{u as We,a as ft,b as Dt,c as Mt,s as St,d as Tt,f as Ct,n as Ae,M as Ve,e as ve,r as Ge,g as At,i as It,h as Pt,j as Et}from"./index-BCZ_PaPs.js";import{u as bt,S as Xe,a as Ze,b as Je,c as Qe,d as et}from"./select-BHszKDL9.js";import{D as $t,a as Ft,b as Rt,c as zt,I as qt,d as Ot,B as Pe,A as Lt,e as Bt,f as Ut,g as Wt,h as Yt,i as Kt,j as Ht,k as _t}from"./alert-dialog-C7LcDuP1.js";import{f as tt,B as Vt}from"./loading-states-8sqwPJAT.js";import{L as Ee}from"./label-Bgbp_wps.js";import{D as Gt,E as Xt}from"./date-picker-BPN4hNGm.js";import{C as vt,a as De,U as Zt,S as Jt,b as Qt,c as ea,d as ta,P as at,e as nt,f as aa,g as na,h as st,i as sa,X as it,T as ia,j as ra,E as oa}from"./icons-DCYerX4F.js";import"./ui-BG6isVGV.js";import"./dates-DgIbn_Pt.js";import"./radix-DkBJ0sSL.js";const la=Array.from({length:12},(a,n)=>String(n+1).padStart(2,"0")),ca=Array.from({length:60},(a,n)=>String(n).padStart(2,"0")),da=["AM","PM"],je=52,pa=320,rt=8,be=16,xe=a=>String(a).padStart(2,"0"),$e=a=>`${a.hour}:${a.minute} ${a.period}`,Te=a=>{if(!a)return{hour:"09",minute:"00",period:"AM"};const n=a.trim(),s=n.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);if(s){const y=s[3].toUpperCase()==="PM"?"PM":"AM";return{hour:xe(parseInt(s[1],10)),minute:s[2],period:y}}const o=n.match(/^(\d{1,2}):(\d{2})/);if(!o)return{hour:"09",minute:"00",period:"AM"};const c=parseInt(o[1],10),d=parseInt(o[2],10);if(Number.isNaN(c)||Number.isNaN(d)||c>23||d>59)return{hour:"09",minute:"00",period:"AM"};const h=c>=12?"PM":"AM",m=c%12===0?12:c%12;return{hour:xe(m),minute:xe(d),period:h}},ma=(a,n)=>{const s=a.trim().toUpperCase();if(!s)return null;let o=null,c=s;const d=s.match(/\s*(AM|PM|A|P)$/);d&&(o=d[1].startsWith("P")?"PM":"AM",c=s.slice(0,s.length-d[0].length).trim());const h=c.replace(/[^0-9:]/g,"");if(!h)return null;let m,y;if(h.includes(":")){const[J,O="0"]=h.split(":");if(!J||!O)return null;m=parseInt(J,10),y=parseInt(O.slice(0,2),10)}else h.length<=2?(m=parseInt(h,10),y=0):h.length===3?(m=parseInt(h.slice(0,1),10),y=parseInt(h.slice(1),10)):(m=parseInt(h.slice(0,2),10),y=parseInt(h.slice(2,4),10));if(Number.isNaN(m)||Number.isNaN(y)||y<0||y>59)return null;if(o){if(m<1||m>12)return null}else{if(m<0||m>23)return null;m===0?(o="AM",m=12):m>12?(o=m>=12?"PM":"AM",m=m%12===0?12:m%12):o=n}return{hour:xe(m),minute:xe(y),period:o}},Ye=a=>{const n=parseInt(a.hour,10)%12,s=a.period==="PM"?n+12:n;return`${xe(s)}:${a.minute}`},ua=a=>Ye(Te(a)),Ie=a=>{const n=a.match(/^(\d{1,2}):(\d{2})/);return n?parseInt(n[1],10)*60+parseInt(n[2],10):0},ot=a=>{const n=(a%1440+1440)%1440,s=Math.floor(n/60),o=n%60;return`${xe(s)}:${xe(o)}`},qe=a=>{const n=(a%1440+1440)%1440,s=Math.floor(n/60),o=n%60,c=s>=12?"PM":"AM",d=s%12===0?12:s%12;return{hour:xe(d),minute:xe(o),period:c}},Oe=(a,n,s,o)=>{const c=Math.min(Math.max(a,n),s);for(let d=c;d<=s;d+=1)if(!o.has(ot(d)))return d;for(let d=n;d<c;d+=1)if(!o.has(ot(d)))return d;return null};function Le({items:a,selected:n,onSelect:s}){const o=i.useRef(null),c=i.useRef(null),d=i.useRef(null),h=i.useRef(n),m=i.useRef(!1),y=i.useRef(!1),[J,O]=i.useState(n),Q=i.useRef(n),ee=Math.max(0,a.indexOf(n));i.useEffect(()=>{if(h.current=n,m.current){m.current=!1;return}if(O(n),!o.current)return;const p=ee*je;Math.abs(o.current.scrollTop-p)>1&&o.current.scrollTo({top:p,behavior:"auto"})},[n,ee]),i.useEffect(()=>{Q.current=J},[J]),i.useEffect(()=>()=>{c.current&&window.clearTimeout(c.current),d.current&&window.cancelAnimationFrame(d.current)},[]);const te=p=>{p!==h.current&&(m.current=!0,s(p))},F=p=>{if(!o.current)return;const k=Math.max(0,Math.min(a.length-1,p)),u=k*je,Y=a[k],z=o.current,M=()=>{o.current&&(o.current.scrollTo({top:u,behavior:"auto"}),O(Y),te(Y))};if(Math.abs(z.scrollTop-u)<=1){M();return}y.current=!0,z.scrollTo({top:u,behavior:"smooth"});const v=performance.now(),K=()=>{if(!o.current){y.current=!1;return}const ce=Math.abs(o.current.scrollTop-u)<=1,I=performance.now()-v>260;if(ce||I){y.current=!1,M();return}d.current=window.requestAnimationFrame(K)};d.current=window.requestAnimationFrame(K)},W=()=>{if(!o.current||y.current)return;const p=Math.round(o.current.scrollTop/je),k=Math.max(0,Math.min(a.length-1,p)),u=a[k];u!==Q.current&&O(u),c.current&&window.clearTimeout(c.current),c.current=window.setTimeout(()=>{if(!o.current)return;const Y=Math.round(o.current.scrollTop/je),z=Math.max(0,Math.min(a.length-1,Y));F(z)},120)},T=p=>{if(p.cancelable&&p.preventDefault(),p.stopPropagation(),Math.abs(p.deltaY)<.5||y.current||(c.current&&window.clearTimeout(c.current),d.current&&window.cancelAnimationFrame(d.current),!o.current))return;const k=je*2.2,u=Math.max(-k,Math.min(k,p.deltaY));o.current.scrollBy({top:u*.65,behavior:"smooth"})};return e.jsxs("div",{className:"time-scroll-col",children:[e.jsxs("div",{ref:o,className:"time-scroll-inner",onScroll:W,onWheel:T,children:[e.jsx("div",{style:{height:je*2}}),a.map(p=>e.jsx("button",{type:"button",className:`time-scroll-item${p===J?" active":""}`,onClick:()=>{if(c.current&&window.clearTimeout(c.current),d.current&&window.cancelAnimationFrame(d.current),y.current=!1,O(p),te(p),!o.current)return;const k=a.indexOf(p);o.current.scrollTo({top:k*je,behavior:"smooth"})},children:p},p)),e.jsx("div",{style:{height:je*2}})]}),e.jsx("div",{className:"time-highlight"})]})}function ha({id:a,name:n,value:s="",onChange:o,disabledTimes:c=[],placeholder:d="Select time",minTime:h,maxTime:m,belowMinMessage:y="This time has already passed.",disabled:J,className:O}){const Q=i.useId(),ee=a??`time-${Q.replace(/:/g,"")}`,te=n??a??ee,[F,W]=i.useState(!1),[T,p]=i.useState(Te(s)),[k,u]=i.useState(!1),[Y,z]=i.useState(""),[M,v]=i.useState(!1),[K,ce]=i.useState({}),I=i.useRef(null),ae=i.useRef(null),de=i.useRef(null),pe=i.useRef(null),_=i.useMemo(()=>new Set(c.map(ua)),[c]),D=h?Ie(h):0,C=m?Ie(m):1439;i.useEffect(()=>{if(s){p(Te(s));return}if(!h&&!m&&c.length===0){p({hour:"09",minute:"00",period:"AM"});return}if(D>C){p(Te(h||"09:00"));return}const x=h?D:Ie("09:00"),w=Oe(x,D,C,_);if(w!==null){p(qe(w));return}p(Te(h||"09:00"))},[s,h,m,c.length,D,C,_]),i.useEffect(()=>{F&&(u(!1),v(!1),z($e(T)))},[F]),i.useEffect(()=>{k||z($e(T))},[T,k]),i.useEffect(()=>{if(!F)return;const x=()=>{const U=ae.current?.getBoundingClientRect();if(!U)return;const Se=window.innerWidth-be*2,r=Math.min(Math.max(U.width,pa),Se),g=de.current?.offsetHeight??0,j=window.innerHeight-U.bottom-be,N=U.top-be,q=j<g&&N>j;let P=U.left;P+r>window.innerWidth-be&&(P=window.innerWidth-r-be),P<be&&(P=be);let Z=q?U.top-g-rt:U.bottom+rt;if(g>0){const le=window.innerHeight-g-be;Z=Math.max(be,Math.min(Z,le))}ce({position:"fixed",top:Z,left:P,width:r})};x();const w=window.requestAnimationFrame(x),H=()=>x(),B=()=>x();return window.addEventListener("scroll",H,!0),window.addEventListener("resize",B),()=>{window.cancelAnimationFrame(w),window.removeEventListener("scroll",H,!0),window.removeEventListener("resize",B)}},[F]),i.useEffect(()=>{if(!F)return;const x=H=>{const B=H.target;I.current&&!I.current.contains(B)&&!de.current?.contains(B)&&W(!1)},w=H=>{H.key==="Escape"&&W(!1)};return document.addEventListener("mousedown",x),document.addEventListener("keydown",w),()=>{document.removeEventListener("mousedown",x),document.removeEventListener("keydown",w)}},[F]);const V=$e(T),ge=Ye(T),ye=Ie(ge),f=i.useMemo(()=>s?$e(Te(s)):d,[s,d]),G=h?D:ye,oe=ye<D,ne=ye>C,se=_.has(ge),S=se||oe||ne,L=i.useMemo(()=>!S||D>C?null:Oe(G,D,C,_),[S,G,D,C,_]),me=i.useMemo(()=>oe?y:ne?"This time is outside clinic hours.":se?"This time already has a booking or conflicts with another booking.":"This time slot is unavailable.",[oe,ne,se,y]);i.useEffect(()=>{if(!F||k||!S||L===null)return;const x=window.setTimeout(()=>{p(w=>{const H=Ye(w),B=Ie(H);return B<D||B>C||_.has(H)?qe(L):w})},3e3);return()=>{window.clearTimeout(x)}},[F,k,S,L,D,C,_]);const X=()=>{z(V),v(!1),u(!0),window.setTimeout(()=>pe.current?.select(),20)},ie=()=>{const x=ma(Y,T.period);if(!x){v(!0);return}p(x),u(!1),v(!1)},we=()=>{const x=Oe(G,D,C,_);p(x!==null?qe(x):{hour:"09",minute:"00",period:"AM"}),u(!1),v(!1)},re=()=>{S||(o?.(ge),W(!1))},Ne=ae.current?.closest(".dialog-root, .d-root");return e.jsxs("div",{className:`time-picker ${O??""}`,ref:I,children:[e.jsxs("button",{type:"button",id:ee,className:`time-trigger${F?" open":""}`,onClick:()=>W(x=>!x),disabled:J,ref:ae,children:[e.jsx(vt,{className:"time-icon"}),e.jsx("span",{className:"time-label",children:f}),e.jsx("span",{className:"time-chevron"})]}),e.jsx("input",{type:"time",id:`${ee}-native`,className:"time-hidden-input",value:s||"",onChange:x=>o?.(x.target.value),name:te,autoComplete:"off",tabIndex:-1,"aria-hidden":"true"}),F&&kt.createPortal(e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"time-overlay",onClick:()=>W(!1)}),e.jsxs("div",{className:"time-popover",style:K,ref:de,children:[e.jsxs("div",{className:"time-popover-head",children:[e.jsx("div",{className:"time-popover-label",children:"Select Time"}),k?e.jsxs("div",{className:"time-type-wrap",children:[e.jsx("input",{id:`${ee}-typed`,name:`${te}-typed`,ref:pe,className:`time-type-input${M?" error":""}`,value:Y,onChange:x=>{z(x.target.value),v(!1)},onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),ie()),x.key==="Escape"&&(x.preventDefault(),u(!1),v(!1))},placeholder:"e.g. 9:30 AM",autoComplete:"off",spellCheck:!1}),e.jsx("button",{type:"button",className:"time-type-ok",onClick:ie,children:"OK"})]}):e.jsxs("button",{type:"button",className:"time-display",onClick:X,title:"Click to type a time",children:[e.jsx("span",{className:`time-popover-value${S?" bad":""}`,children:V}),e.jsx("span",{className:"time-edit-hint",children:"type"})]})]}),k&&e.jsx("div",{className:`time-type-hint${M?" error":""}`,children:M?"Try 9:30 AM, 14:00, or 930p":"Enter confirms, Esc cancels"}),e.jsxs("div",{className:"time-col-headers",children:[e.jsx("span",{children:"Hour"}),e.jsx("span",{children:"Min"}),e.jsx("span",{children:"Period"})]}),e.jsxs("div",{className:"time-scroll-grid",children:[e.jsx(Le,{items:la,selected:T.hour,onSelect:x=>p(w=>({...w,hour:x}))}),e.jsx(Le,{items:ca,selected:T.minute,onSelect:x=>p(w=>({...w,minute:x}))}),e.jsx(Le,{items:da,selected:T.period,onSelect:x=>p(w=>({...w,period:x}))})]}),e.jsxs("div",{className:`time-status ${S?"unavailable":"available"}`,children:[e.jsx("span",{className:"time-status-dot"}),S?me:"This time slot is available"]}),e.jsxs("div",{className:"time-footer",children:[e.jsx("button",{type:"button",className:"time-btn-reset",onClick:we,children:"Reset"}),e.jsxs("button",{type:"button",className:"time-btn-confirm",onClick:re,disabled:S,children:["Confirm ",V]})]})]})]}),Ne??document.body)]})}const xa="Asia/Manila",ga=1439,Ke=()=>{const a=new Intl.DateTimeFormat("en-US",{timeZone:xa,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date),n=a.find(h=>h.type==="year")?.value??"0000",s=a.find(h=>h.type==="month")?.value??"01",o=a.find(h=>h.type==="day")?.value??"01",c=a.find(h=>h.type==="hour")?.value??"00",d=a.find(h=>h.type==="minute")?.value??"00";return{dateKey:`${n}-${s}-${o}`,timeValue:`${c}:${d}`}},lt=()=>Ke().timeValue,Be=(a,n)=>{if(!a||!n)return!1;const{dateKey:s,timeValue:o}=Ke();return a<s?!0:a>s?!1:n<o},ke=a=>{const[n="0",s="0"]=a.split(":"),o=parseInt(n,10),c=parseInt(s,10);return Number.isNaN(o)||Number.isNaN(c)?0:o*60+c},ct=a=>{const n=String(Math.floor(a/60)).padStart(2,"0"),s=String(a%60).padStart(2,"0");return`${n}:${s}`},fa=/^(\d{4})-(\d{2})-(\d{2})$/,dt=a=>{const n=a.match(fa);if(!n)return null;const s=Number(n[1]),o=Number(n[2]),c=Number(n[3]),d=new Date(s,o-1,c);return Number.isNaN(d.getTime())?null:["sun","mon","tue","wed","thu","fri","sat"][d.getDay()]??null};function ba({open:a,onClose:n,appointment:s,defaultDate:o}){const{appointments:c,addAppointment:d,updateAppointment:h,checkOverlap:m}=We(),{patients:y}=ft(),{dentists:J,fetchDentists:O}=bt(),{clinicSettings:Q,blockedDates:ee,procedures:te,fetchClinicSettings:F,fetchBlockedDates:W,fetchProcedures:T}=Dt(),{user:p}=Mt(),[k,u]=i.useState(""),[Y,z]=i.useState(!1),[M,v]=i.useState([]),[K,ce]=i.useState(!1),[I,ae]=i.useState(""),de=i.useRef(null),pe=J.filter(r=>r.status==="active"),_=i.useMemo(()=>St(y),[y]),D=i.useMemo(()=>Tt(te),[te]),C=Q.clinicHoursStart||"08:00",V=Q.clinicHoursEnd||"18:00",ge=i.useMemo(()=>new Set(ee.map(r=>r.blockedDate)),[ee]),ye=(r,g)=>{v(g?j=>j.includes(r)?j:[...j,r]:j=>j.filter(N=>N!==r))},[f,G]=i.useState({patientId:"",appointmentDate:o||"",appointmentTime:"",purpose:"",dentistId:""});i.useEffect(()=>{a&&(O(),F(),W(),T())},[W,F,O,T,a]),i.useEffect(()=>{if(s){G({patientId:s.patientId.toString(),appointmentDate:s.appointmentDate,appointmentTime:s.appointmentTime,purpose:s.purpose,dentistId:s.dentistId?.toString()||""});const r=s.purpose.split(",").map(N=>N.trim()).filter(Boolean),g=[],j=[];r.forEach(N=>{const q=Ct(N,D);if(q){const P=Ae(q.code);P&&g.push(P);return}j.push(N)}),v(Array.from(new Set(g))),j.length>0?(v(N=>N.includes("OTHER")?N:[...N,"OTHER"]),ae(j.join(", "))):ae("")}else G({patientId:"",appointmentDate:o||"",appointmentTime:"",purpose:"",dentistId:""}),v([]),ae("");u("")},[s,o,a,D]),i.useEffect(()=>{if(!a||!K)return;const r=window.requestAnimationFrame(()=>{de.current?.scrollIntoView({behavior:"smooth",block:"start",inline:"nearest"})});return()=>window.cancelAnimationFrame(r)},[a,K]);const oe=Ke().dateKey,ne=ke(C),se=ke(V),S=dt(f.appointmentDate),L=S===null?!0:!!Q.clinicDays[S],me=!!f.appointmentDate&&ge.has(f.appointmentDate),X=f.appointmentDate&&S!==null?!L:!1,ie=f.appointmentDate===oe,we=ke(lt()),re=Math.max(ne,we),Ne=re>se,x=me||X||ie&&Ne,w=ie?ct(Math.min(re,ga)):C,H=ie&&we>ne?"This time has already passed.":`This time is outside clinic hours (${C} to ${V}).`,B=V,U=i.useMemo(()=>{if(!f.appointmentDate)return[];const r=new Set,g=Ve-1;return c.filter(N=>N.appointmentDate===f.appointmentDate&&N.status!=="cancelled"&&N.id!==s?.id).forEach(N=>{const q=ke(N.appointmentTime);for(let P=-g;P<=g;P+=1){const Z=q+P;Z<0||Z>1439||r.add(ct(Z))}}),Array.from(r)},[c,s?.id,f.appointmentDate]),Se=async r=>{if(r.preventDefault(),u(""),!f.appointmentDate){u("Please select an appointment date.");return}const g=y.find(ue=>ue.id===parseInt(f.patientId));if(!g||!p){u("Please select a patient and ensure you are signed in.");return}const j=pe.find(ue=>ue.id===parseInt(f.dentistId));if(!j){u("Please select a dentist.");return}if(M.length===0){u("Please select at least one procedure.");return}if(M.includes("OTHER")&&!I.trim()){u("Please specify the custom procedure.");return}if(!f.appointmentTime){u("Please select an appointment time.");return}if(me){u("This date is blocked in clinic schedule settings.");return}if(X){u("Clinic is closed on this day. Choose another date.");return}if(ie&&Ne){u("No appointment slots are left for today. Please choose another date.");return}const N=ke(f.appointmentTime);if(N<ne||N>se){u(`Appointments can only be booked from ${C} to ${V}.`);return}if(ie&&Be(f.appointmentDate,f.appointmentTime)){u("You can't book this time because it has already passed.");return}const q=j.id,P=j.name;if(m(f.appointmentDate,f.appointmentTime,q,s?.id)){u(`You can't book this time because it conflicts with an existing appointment (minimum ${Ve}-minute gap).`);return}const le=M.filter(ue=>ue!=="OTHER").map(ue=>D.find(ze=>Ae(ze.code)===Ae(ue))?.label||ue);M.includes("OTHER")&&I.trim()&&le.push(I.trim());const fe={patientId:g.id,patientName:tt(g.firstName,g.lastName,g.middleName),dentistId:q,dentistName:P,appointmentDate:f.appointmentDate,appointmentTime:f.appointmentTime,purpose:le.join(", "),status:"scheduled",createdBy:p?.id||1};z(!0);const Re=s?await h(s.id,fe):await d(fe);if(z(!1),Re){ve.success(s?"Appointment updated.":"Appointment added."),n();return}u("Failed to save appointment. Please try again.")};return e.jsx($t,{open:a,onOpenChange:n,children:e.jsxs(Ft,{className:"dialog-panel max-w-lg max-h-[90vh] overflow-hidden",children:[e.jsx("style",{children:`
          .apd-form {
            display: flex;
            flex-direction: column;
            gap: 0;
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }

          .dialog-head + .apd-form {
            padding: 0;
            overflow: hidden;
          }

          .apd-body {
            padding: 0 32px;
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            overscroll-behavior-x: none;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-y;
          }

          .apd-section {
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px 0;
            border-bottom: 1px solid var(--dialog-border);
          }

          .apd-proc-section {
            scroll-margin-top: 12px;
          }

          .apd-section:last-of-type {
            border-bottom: none;
            padding-bottom: 0;
          }

          .apd-section-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--dialog-accent);
          }

          .apd-section-title svg {
            color: var(--dialog-accent);
          }

          .apd-panel {
            padding: 0;
            background: transparent;
            border: none;
            border-radius: 0;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .apd-proc-panel {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 10px;
            overflow: hidden;
            padding: 0;
            gap: 0;
          }

          .apd-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .apd-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .apd-proc-toggle {
            width: 100%;
            padding: 12px 14px;
            border: none;
            border-radius: 10px;
            background: var(--dialog-base);
            color: var(--dialog-text);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            text-align: left;
            cursor: pointer;
            transition: background 0.2s;
          }

          .apd-proc-toggle:hover {
            background: var(--bg-glass);
          }

          .apd-proc-placeholder {
            color: var(--dialog-muted);
          }

          .apd-proc-body {
            border-top: 1px solid var(--dialog-border);
            padding: 12px;
          }

          .apd-select-empty {
            padding: 10px 12px;
            color: var(--dialog-muted);
            font-size: 13px;
          }

          .apd-custom-wrap {
            margin-top: 12px;
            padding-top: 12px;
            border-top: 1px solid var(--dialog-border);
          }

          .apd-error {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid rgba(244, 63, 94, 0.35);
            background: rgba(244, 63, 94, 0.12);
            color: var(--red);
            font-size: 13px;
          }

          @media (max-width: 760px) {
            .apd-body {
              padding: 0 20px;
            }

            .apd-grid-2 {
              grid-template-columns: 1fr;
            }
          }
        `}),e.jsx(Rt,{className:"dialog-head",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"dialog-icon",children:e.jsx(De,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx(zt,{className:"dialog-title",children:s?"Edit Appointment":"New Appointment"}),e.jsx("p",{className:"dialog-subtitle",children:s?"Update appointment details":"Schedule a new appointment"})]})]})}),e.jsxs("form",{noValidate:!0,onSubmit:Se,className:"apd-form",children:[e.jsxs("div",{className:"apd-body",children:[e.jsxs("div",{className:"apd-section",children:[e.jsxs("div",{className:"apd-section-title",children:[e.jsx(Zt,{className:"w-4 h-4"}),e.jsx("span",{children:"Patient & Dentist"})]}),e.jsxs("div",{className:"apd-panel",children:[e.jsxs("div",{className:"apd-field",children:[e.jsx(Ee,{htmlFor:"patientId",children:"Patient *"}),e.jsxs(Xe,{value:f.patientId,typeahead:!0,onValueChange:r=>{G({...f,patientId:r})},children:[e.jsx(Ze,{id:"patientId",children:e.jsx(Je,{placeholder:"Select patient"})}),e.jsx(Qe,{children:_.length===0?e.jsx("div",{className:"apd-select-empty",children:"No patients available."}):_.map(r=>e.jsx(et,{value:r.id.toString(),searchText:`${r.firstName} ${r.lastName} ${r.middleName??""} ${r.lastName} ${r.firstName} ${r.contactNo}`,children:tt(r.firstName,r.lastName,r.middleName)},r.id))})]})]}),e.jsxs("div",{className:"apd-field",children:[e.jsx(Ee,{htmlFor:"dentistId",children:"Dentist *"}),e.jsxs(Xe,{value:f.dentistId,typeahead:!0,onValueChange:r=>G({...f,dentistId:r}),children:[e.jsx(Ze,{id:"dentistId",children:e.jsx(Je,{placeholder:"Select dentist"})}),e.jsx(Qe,{children:pe.map(r=>e.jsx(et,{value:r.id.toString(),searchText:r.name,children:r.name},r.id))})]})]})]})]}),e.jsxs("div",{className:"apd-section",children:[e.jsxs("div",{className:"apd-section-title",children:[e.jsx(vt,{className:"w-4 h-4"}),e.jsx("span",{children:"Schedule"})]}),e.jsx("div",{className:"apd-panel",children:e.jsxs("div",{className:"apd-grid-2",children:[e.jsxs("div",{className:"apd-field",children:[e.jsx(Ee,{htmlFor:"appointmentDate",children:"Date *"}),e.jsx(Gt,{id:"appointmentDate",value:f.appointmentDate,onChange:r=>{const g=r===oe,j=dt(r),N=j===null?!1:!Q.clinicDays[j],q=ge.has(r),P=ke(lt()),Z=Math.max(ne,P);G(le=>{const fe={...le,appointmentDate:r};return g&&Z>se&&(fe.appointmentTime=""),(N||q)&&(fe.appointmentTime=""),r===oe&&le.appointmentTime&&Be(r,le.appointmentTime)&&(fe.appointmentTime=""),fe}),g&&Z>se?u("No appointment slots are left for today. Please choose another date."):u(q?"This date is blocked in clinic schedule settings.":N?"Clinic is closed on this day. Choose another date.":"")},required:!0})]}),e.jsxs("div",{className:"apd-field",children:[e.jsx(Ee,{htmlFor:"appointmentTime",children:"Time *"}),e.jsx(ha,{id:"appointmentTime",value:f.appointmentTime,minTime:w,maxTime:B,belowMinMessage:H,disabledTimes:U,disabled:x,onChange:r=>{const g=ke(r);if(g<ne||g>se){u(`Appointments can only be booked from ${C} to ${V}.`);return}if(ie&&r&&Be(f.appointmentDate,r)){u("You can't book this time because it has already passed.");return}G(j=>({...j,appointmentTime:r})),u("")}})]})]})})]}),e.jsxs("div",{className:"apd-section apd-proc-section",ref:de,children:[e.jsxs("div",{className:"apd-section-title",children:[e.jsx(Jt,{className:"w-4 h-4"}),e.jsx("span",{children:"Procedures *"}),M.length>0&&e.jsxs("span",{className:"procedure-count",children:[M.length," selected"]})]}),e.jsxs("div",{className:"apd-panel apd-proc-panel",children:[e.jsxs("button",{type:"button",onClick:()=>ce(r=>!r),className:"apd-proc-toggle",children:[e.jsx("span",{className:"flex-1",children:M.length>0?e.jsxs("span",{className:"flex flex-wrap gap-1",children:[M.slice(0,3).map(r=>{const g=D.find(j=>Ae(j.code)===Ae(r));return e.jsx("span",{className:"procedure-pill",children:g?.label||r},r)}),M.length>3&&e.jsxs("span",{className:"procedure-pill muted",children:["+",M.length-3," more"]})]}):e.jsx("span",{className:"apd-proc-placeholder",children:"Select procedures..."})}),K?e.jsx(Qt,{className:"h-4 w-4 apd-proc-placeholder flex-shrink-0"}):e.jsx(ea,{className:"h-4 w-4 apd-proc-placeholder flex-shrink-0"})]}),K&&e.jsxs("div",{className:"apd-proc-body",children:[e.jsx("div",{className:"procedure-chip-grid",children:D.map(r=>{const g=M.includes(r.code);return e.jsxs("button",{type:"button",className:`procedure-chip${g?" selected":""}`,onClick:()=>ye(r.code,!g),children:[g&&e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",children:e.jsx("path",{d:"M3 8L6 11L13 4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),r.label]},r.code)})}),M.includes("OTHER")&&e.jsx("div",{className:"apd-custom-wrap",children:e.jsx(qt,{placeholder:"Specify custom procedure...",value:I,onChange:r=>ae(r.target.value)})})]})]})]}),k&&e.jsxs("div",{className:"apd-error",children:[e.jsx(ta,{className:"w-4 h-4"}),k]})]}),e.jsxs(Ot,{className:"dialog-foot gap-2 sm:gap-0",children:[e.jsx(Pe,{type:"button",variant:"outline",onClick:n,className:"btn btn-ghost",children:"Cancel"}),e.jsx(Pe,{type:"submit",disabled:Y,className:"btn btn-primary",children:e.jsx(Vt,{loading:Y,idleLabel:s?"Update Appointment":"Schedule Appointment",loadingLabel:"Saving..."})})]})]})]})})}const pt=a=>{const n=[],s=a.getDay(),o=new Date(a);o.setDate(a.getDate()-(s+6)%7);for(let c=0;c<7;c++){const d=new Date(o);d.setDate(o.getDate()+c),n.push(d)}return n},he=a=>`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`,mt=a=>`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}`,ut=a=>{const n=new Date(a.getFullYear(),a.getMonth(),1),s=new Date(a.getFullYear(),a.getMonth()+1,0);return{fromDate:he(n),toDate:he(s)}},va="Asia/Manila",ya=/^(\d{4})-(\d{2})-(\d{2})$/,Me=a=>{const n=a.match(ya);if(!n)return null;const s=Number(n[1]),o=Number(n[2]),c=Number(n[3]);return new Date(s,o-1,c)},wa=a=>{const n=Me(a);return n?new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}).format(n):a},ja=a=>{const[n,s]=a.slice(0,5).split(":").map(Number);if(!Number.isFinite(n)||!Number.isFinite(s))return a;const o=new Date(2e3,0,1,n,s);return new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}).format(o)},yt=(a=new Date)=>{const n=new Intl.DateTimeFormat("en-US",{timeZone:va,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(a),s=n.find(m=>m.type==="year")?.value??"0000",o=n.find(m=>m.type==="month")?.value??"01",c=n.find(m=>m.type==="day")?.value??"01",d=Number(n.find(m=>m.type==="hour")?.value??"0"),h=Number(n.find(m=>m.type==="minute")?.value??"0");return{dateKey:`${s}-${o}-${c}`,minutesFromMidnight:d*60+h}},Na=(a=new Date)=>yt(a).dateKey,ka=()=>Me(Na())??new Date,Da=a=>{if(!a)return null;let n=a.trim();n.includes("T")&&(n=n.split("T")[1]??n),n.includes(" ")&&(n=n.split(" ")[1]??n),n.includes(".")&&(n=n.split(".")[0]??n);const[s="",o=""]=n.split(":"),c=Number.parseInt(s,10),d=Number.parseInt(o,10);return Number.isNaN(c)||Number.isNaN(d)?null:c*60+d},ht=(a,n,s)=>{if(a.status!=="scheduled")return!1;if(a.appointmentDate<n)return!0;if(a.appointmentDate>n)return!1;const o=Da(a.appointmentTime);return o===null?!1:o<s},Ue=["SUN","MON","TUE","WED","THU","FRI","SAT"],Fe=["January","February","March","April","May","June","July","August","September","October","November","December"],xt={scheduled:{label:"Scheduled",color:"var(--accent)",bg:"var(--accent-dim)",dot:"var(--accent)",border:"color-mix(in srgb, var(--accent) 38%, transparent)"},completed:{label:"Completed",color:"var(--accent)",bg:"var(--accent-dim)",dot:"var(--accent)",border:"color-mix(in srgb, var(--accent) 38%, transparent)"},cancelled:{label:"Cancelled",color:"var(--red)",bg:"color-mix(in srgb, var(--red) 14%, transparent)",dot:"var(--red)",border:"color-mix(in srgb, var(--red) 34%, transparent)"},"in-progress":{label:"In Progress",color:"var(--amber)",bg:"color-mix(in srgb, var(--amber) 14%, transparent)",dot:"var(--amber)",border:"color-mix(in srgb, var(--amber) 34%, transparent)"}},gt=a=>{if(!a)return"";let n=a;n.includes("T")&&(n=n.split("T")[1]),n.includes(" ")&&(n=n.split(" ")[1]),n.includes(".")&&(n=n.split(".")[0]);const[s,o]=n.split(":"),c=parseInt(s,10),d=parseInt(o??"0",10);if(Number.isNaN(c))return a;const h=c>=12?"PM":"AM",m=c%12===0?12:c%12;return`${String(m).padStart(2,"0")}:${String(d).padStart(2,"0")} ${h}`},Ma=a=>a==="completed"?"completed":a==="scheduled"?"scheduled":a==="cancelled"||a==="no-show"?"cancelled":"scheduled";function qa(){const{appointments:a,addAppointment:n,updateAppointment:s,deleteAppointment:o,fetchAppointments:c,loading:d,error:h}=We(),{patients:m,fetchPatients:y}=ft(),{dentists:J,fetchDentists:O,getActiveDentists:Q}=bt(),[ee,te]=i.useState(!1),[F,W]=i.useState(null),T=ka(),[p,k]=i.useState(()=>new Date(T)),[u,Y]=i.useState(()=>new Date(T)),[z,M]=i.useState("all"),[v,K]=i.useState(()=>new Date(T.getFullYear(),T.getMonth(),1)),[ce,I]=i.useState(!1),[ae,de]=i.useState(null),[pe,_]=i.useState(()=>Date.now()),[D,C]=i.useState([]),[V,ge]=i.useState(null),[ye,f]=i.useState({}),G=i.useRef(new Set),oe=i.useRef(new Set),ne=i.useCallback(async t=>{const l=mt(t);if(G.current.has(l)||oe.current.has(l))return;oe.current.add(l);const{fromDate:b,toDate:A}=ut(t);await c({fromDate:b,toDate:A,append:!0}),We.getState().error||G.current.add(l),oe.current.delete(l)},[c]);i.useEffect(()=>{const t=new Map;[p,v,...pt(u)].forEach(l=>{t.set(mt(l),new Date(l.getFullYear(),l.getMonth(),1))}),t.forEach(l=>{ne(l)})},[ne,v,p,u]),i.useEffect(()=>{y(),O();let t=!1;const l=async()=>{try{const R=await At();t||C(R)}catch(R){!t&&!It(R)&&ve.error("Booking requests could not be loaded.",R instanceof Error?R.message:"Please try again.")}},b=()=>{l()};l();const A=window.setInterval(l,3e4);return window.addEventListener("focus",b),()=>{t=!0,window.clearInterval(A),window.removeEventListener("focus",b)}},[O,y]);const se=async(t,l)=>{const b=ye[t.id];if(l==="confirm"&&b===void 0){ve.error("Choose a dentist first.","Select the dentist who will handle this appointment.");return}ge(t.id);try{const A=l==="confirm"?await Pt(t.id,b):await Et(t.id);if(ve.success(A),C(R=>R.filter(E=>E.id!==t.id)),f(R=>{const E={...R};return delete E[t.id],E}),l==="confirm"){const R=Me(t.appointmentDate)??new Date,{fromDate:E,toDate:$}=ut(R);await c({fromDate:E,toDate:$,append:!0})}}catch(A){ve.error("Booking request could not be updated.",A instanceof Error?A.message:"Please try again.")}finally{ge(null)}};i.useEffect(()=>{if(!ce)return;const t=l=>{l.key==="Escape"&&I(!1)};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[ce]),i.useEffect(()=>{const t=window.setInterval(()=>{_(Date.now())},1e3);return()=>window.clearInterval(t)},[]);const S=i.useMemo(()=>yt(new Date(pe)),[pe]),L=i.useMemo(()=>Me(S.dateKey)??new Date(pe),[S.dateKey,pe]),me=he(p),X=S.dateKey,ie=i.useMemo(()=>a.filter(t=>t.appointmentDate===me).filter(t=>!ht(t,X,S.minutesFromMidnight)).sort((t,l)=>t.appointmentTime.localeCompare(l.appointmentTime)),[a,me,X,S.minutesFromMidnight]),we=i.useMemo(()=>new Map(m.map(t=>[t.id,t])),[m]),re=i.useMemo(()=>ie.map(t=>{const l=we.get(t.patientId),b=Ge({patientId:t.patientId,patientName:t.patientName,firstName:l?.firstName,middleName:l?.middleName,lastName:l?.lastName,photoUrl:l?.photoUrl});return{id:t.id,patientId:t.patientId,patientName:t.patientName,initials:b.initials,avatarGradient:b.gradient,avatarPhotoUrl:b.photoUrl,procedure:t.purpose,doctor:t.dentistName,time:gt(t.appointmentTime),duration:"N/A",status:Ma(t.status),raw:t}}),[ie,we]),Ne=z==="all"?re:re.filter(t=>t.status===z),x=i.useMemo(()=>({all:re.length,scheduled:re.filter(t=>t.status==="scheduled").length,completed:re.filter(t=>t.status==="completed").length,cancelled:re.filter(t=>t.status==="cancelled").length}),[re]),w=i.useMemo(()=>pt(u),[u]),H=i.useMemo(()=>new Set(w.map(t=>he(t))),[w]),B=i.useMemo(()=>a.filter(t=>H.has(t.appointmentDate)),[a,H]),U=i.useMemo(()=>({today:a.filter(t=>t.appointmentDate===X).length,scheduled:B.filter(t=>t.status==="scheduled").length,completed:B.filter(t=>t.status==="completed").length,cancelled:B.filter(t=>t.status==="cancelled"||t.status==="no-show").length}),[a,B,X]),Se=i.useMemo(()=>{const t=`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}`,l=a.filter(b=>b.appointmentDate.startsWith(t)).map(b=>b.appointmentDate);return new Set(l)},[a,v]),r=i.useMemo(()=>a.filter(t=>ht(t,X,S.minutesFromMidnight)).sort((t,l)=>{const b=l.appointmentDate.localeCompare(t.appointmentDate);return b!==0?b:l.appointmentTime.localeCompare(t.appointmentTime)}),[a,X,S.minutesFromMidnight]),g=t=>he(t)===he(L),j=t=>he(t)===me,N=t=>Se.has(he(t)),q=t=>{k(t),Y(t)},P=()=>{const t=v.getFullYear(),l=v.getMonth(),b=new Date(t,l,1).getDay(),A=new Date(t,l+1,0).getDate(),R=new Date(t,l,0).getDate(),E=[];for(let $=b-1;$>=0;$--)E.push({date:new Date(t,l-1,R-$),isCurrentMonth:!1});for(let $=1;$<=A;$++)E.push({date:new Date(t,l,$),isCurrentMonth:!0});for(;E.length%7!==0;){const $=E[E.length-1].date;E.push({date:new Date($.getFullYear(),$.getMonth(),$.getDate()+1),isCurrentMonth:!1})}return E},Z=()=>K(new Date(v.getFullYear(),v.getMonth()-1,1)),le=new Date(v.getFullYear(),v.getMonth()+1,1),fe=le.getFullYear()<=L.getFullYear(),Re=()=>K(le),ue=()=>{const t=new Date(u);t.setDate(t.getDate()-7),Y(t)},He=()=>{const t=new Date(u);t.setDate(t.getDate()+7),Y(t)},ze=()=>{const t=p;return`${Ue[t.getDay()].charAt(0)+Ue[t.getDay()].slice(1).toLowerCase()}, ${Fe[t.getMonth()]} ${t.getDate()}, ${t.getFullYear()}`},_e=()=>{W(null),te(!0)},wt=t=>{W(t),te(!0)},Ce=async(t,l)=>{if(!await s(t,{status:l})){ve.error("Failed to update appointment.","Please try again.");return}const A=l==="completed"?"completed":l==="cancelled"?"cancelled":l==="no-show"?"marked as no-show":l;ve.success(`Appointment ${A}.`)},jt=t=>{de(t)},Nt=async()=>{if(!ae)return;if(!await o(ae)){ve.error("Failed to delete appointment.","Please try again.");return}ve.success("Appointment deleted."),de(null)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .ap-booking-requests { padding:24px; }
        .ap-booking-requests-head { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:18px; }
        .ap-booking-requests-title { display:flex; align-items:center; gap:10px; font-family:'Outfit',sans-serif; font-size:17px; font-weight:700; color:var(--text-primary,#f0f4ff); }
        .ap-booking-requests-icon { width:34px; height:34px; display:flex; align-items:center; justify-content:center; border-radius:10px; color:var(--accent); background:var(--accent-dim); }
        .ap-booking-requests-count { padding:4px 9px; border:1px solid rgba(245,158,11,.25); border-radius:999px; color:#fbbf24; background:rgba(245,158,11,.1); font-size:11px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; }
        .ap-booking-request-list { display:grid; gap:10px; }
        .ap-booking-request { display:grid; grid-template-columns:minmax(180px,1.2fr) minmax(270px,2fr) auto; align-items:center; gap:20px; padding:16px 18px; border:1px solid var(--border,rgba(255,255,255,.07)); border-radius:12px; background:var(--bg-glass,rgba(255,255,255,.035)); transition:all .2s ease; }
        .ap-booking-request:hover { border-color:var(--accent-glow); background:var(--bg-elevated,#111d35); transform:translateY(-1px); }
        .ap-booking-request-name { display:flex; align-items:center; gap:11px; min-width:0; }
        .ap-booking-request-avatar { width:38px; height:38px; flex:0 0 38px; display:flex; align-items:center; justify-content:center; border-radius:12px; color:var(--accent); background:var(--accent-dim); font-family:'Outfit',sans-serif; font-size:14px; font-weight:800; }
        .ap-booking-request-name strong { display:block; overflow:hidden; color:var(--text-primary,#f0f4ff); font-size:14px; text-overflow:ellipsis; white-space:nowrap; }
        .ap-booking-request-phone { display:block; margin-top:3px; color:var(--text-muted,#3d4f6e); font-size:12px; }
        .ap-booking-request-details { display:flex; flex-wrap:wrap; gap:8px; }
        .ap-booking-request-detail { display:inline-flex; align-items:center; gap:6px; padding:7px 9px; border-radius:8px; color:var(--text-secondary,#7a8aab); background:rgba(255,255,255,.04); font-size:12px; }
        .ap-booking-request-detail svg { color:var(--accent); }
        .ap-booking-request-service { color:var(--text-primary,#f0f4ff); font-weight:600; }
        .ap-booking-request-notes { width:100%; color:var(--text-muted,#3d4f6e); font-size:12px; }
        .ap-booking-request-dentist { display:flex; align-items:center; gap:8px; width:100%; color:var(--text-muted,#3d4f6e); font-size:12px; }
        .ap-booking-request-dentist select { min-width:190px; padding:7px 28px 7px 9px; border:1px solid var(--border,rgba(255,255,255,.1)); border-radius:8px; outline:none; color:var(--text-secondary,#7a8aab); background:var(--bg-surface,#0d1526); font:inherit; cursor:pointer; }
        .ap-booking-request-dentist select:focus { border-color:var(--accent); box-shadow:0 0 0 3px var(--accent-dim); }
        .ap-booking-request-actions { display:flex; justify-content:flex-end; gap:8px; }
        .ap-booking-request-action { min-width:78px; justify-content:center; }
        .ap-booking-request-action.decline { color:#fb7185; border-color:rgba(244,63,94,.28); background:rgba(244,63,94,.08); }
        .ap-booking-request-action.decline:hover:not(:disabled) { color:#fecdd3; border-color:rgba(244,63,94,.5); background:rgba(244,63,94,.16); }
        .ap-booking-request-action.confirm { color:#001018; }
        @media (max-width: 900px) { .ap-booking-request { grid-template-columns:1fr; gap:14px; } .ap-booking-request-actions { justify-content:flex-start; } }
        @media (max-width: 520px) { .ap-booking-requests { padding:18px; } .ap-booking-requests-head { align-items:flex-start; flex-direction:column; } .ap-booking-request-actions { width:100%; } .ap-booking-request-action { flex:1; } }
        .ap-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:20px; animation: fadeUp 0.4s ease-out backwards; }
        .ap-stat-card { background:var(--bg-surface, #0d1526); border:1px solid var(--border, rgba(255,255,255,0.07)); border-radius:var(--radius, 14px); padding:20px 22px; transition:all 0.25s cubic-bezier(0.16,1,0.3,1); }
        .ap-stat-card:hover { background:var(--bg-elevated, #111d35); border-color:var(--border-bright, rgba(255,255,255,0.13)); transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,0.3); }
        .ap-stat-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
        .ap-stat-label { font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-muted, #3d4f6e); }
        .ap-stat-icon { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; }
        .ap-stat-value { font-family:'Outfit',sans-serif; font-size:34px; font-weight:800; color:var(--text-primary, #f0f4ff); letter-spacing:-0.03em; line-height:1; margin-bottom:4px; }
        .ap-stat-sub { font-size:12px; color:var(--text-muted, #3d4f6e); }

        .ap-calendar-card { background:var(--bg-surface, #0d1526); border:1px solid var(--border, rgba(255,255,255,0.07)); border-radius:var(--radius, 14px); padding:28px 32px; margin-bottom:20px; animation: fadeUp 0.4s ease-out 0.05s backwards; }
        .ap-cal-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; }
        .ap-cal-title { font-family:'Outfit',sans-serif; font-size:16px; font-weight:700; color:var(--text-primary, #f0f4ff); }
        .ap-cal-nav { display:flex; align-items:center; gap:8px; }
        .ap-cal-nav-btn { width:36px; height:36px; border-radius:10px; background:var(--bg-glass, rgba(255,255,255,0.05)); border:1px solid var(--border, rgba(255,255,255,0.08)); color:var(--text-secondary, #7a8aab); cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
        .ap-cal-nav-btn:hover { background:var(--accent-dim); border-color:var(--accent-glow); color:var(--accent); }
        .ap-cal-month { font-size:14px; font-weight:600; color:var(--text-primary, #f0f4ff); min-width:120px; text-align:center; }
        .ap-cal-body { display:flex; align-items:stretch; gap:16px; margin-bottom:24px; }
        .ap-cal-days { display:grid; grid-template-columns:repeat(7,1fr); gap:8px; flex:1; }
        .ap-day-cell { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:12px 8px; border-radius:14px; border:1.5px solid var(--border, rgba(255,255,255,0.07)); cursor:pointer; transition:all 0.2s cubic-bezier(0.16,1,0.3,1); gap:6px; background:var(--bg-glass, rgba(255,255,255,0.035)); box-shadow:inset 0 1px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.04); }
        .ap-day-cell:hover { background:var(--bg-elevated, #111d35); border-color:var(--border-bright, rgba(255,255,255,0.13)); box-shadow:0 8px 20px rgba(0,0,0,0.08); }
        .ap-day-cell.today { border-color:var(--accent-dim, rgba(0,229,204,0.12)); background:var(--accent-dim); }
        .ap-day-cell.selected { background:var(--accent); border-color:color-mix(in srgb, #001018 18%, transparent); box-shadow:0 0 18px rgba(0,229,204,0.3); }
        .ap-day-name { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-muted, #3d4f6e); }
        .ap-day-cell.selected .ap-day-name { color:rgba(0,0,0,0.65); }
        .ap-day-cell.today .ap-day-name { color:var(--accent); }
        .ap-day-num { font-family:'Outfit',sans-serif; font-size:20px; font-weight:700; color:var(--text-primary, #f0f4ff); line-height:1; }
        .ap-day-cell.selected .ap-day-num { color:#001018; }
        .ap-day-dots { display:flex; gap:3px; align-items:center; height:6px; }
        .ap-day-dot { width:5px; height:5px; border-radius:50%; background:var(--accent); }
        .ap-day-cell.selected .ap-day-dot { background:rgba(0,0,0,0.4); }

        .ap-date-input-wrap { position:relative; display:inline-flex; align-items:center; }
        .ap-date-display-btn { display:flex; align-items:center; gap:8px; height:40px; padding:0 14px; background:var(--bg-glass, rgba(255,255,255,0.05)); border:1.5px solid var(--border, rgba(255,255,255,0.08)); border-radius:10px; color:var(--text-secondary, #7a8aab); font-size:13px; font-family:'DM Sans',sans-serif; cursor:pointer; transition:all 0.2s; white-space:nowrap; }
        .ap-date-display-btn:hover { border-color:var(--accent-glow); background:var(--accent-dim); color:var(--text-primary); }
        .ap-date-display-btn.open { border-color:var(--accent); background:var(--accent-dim); color:var(--text-primary); box-shadow:0 0 0 3px var(--accent-dim); }

        .ap-mini-cal-popup { position:absolute; top:calc(100% + 8px); right:0; z-index:200; background:var(--bg-surface, #0d1526); border:1px solid var(--border-bright, rgba(255,255,255,0.13)); border-radius:16px; padding:16px; width:272px; box-shadow:0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05); animation:popIn 0.15s cubic-bezier(0.16,1,0.3,1); }
        @keyframes popIn { from { opacity:0; transform:translateY(-6px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }
        .ap-mini-cal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
        .ap-mini-editable { min-width:132px; }
        .ap-mini-editable .date-month-year-btn { color:var(--text-primary, #f0f4ff); }
        .ap-mini-editable .date-month-year-btn.year { color:var(--text-secondary, #7a8aab); }
        .ap-mini-editable .date-month-year-btn:hover { background:var(--accent-dim); color:var(--accent); }
        .ap-mini-editable .date-month-year-btn.active { border-color:var(--accent-glow); background:var(--accent-dim); color:var(--accent); }
        .ap-mini-editable .date-month-year-list { border-color:var(--border-bright, rgba(255,255,255,0.16)); background:var(--bg-elevated, rgba(255,255,255,0.06)); }
        .ap-mini-editable .date-month-year-option { color:var(--text-secondary, #7a8aab); }
        .ap-mini-editable .date-month-year-option:hover { background:var(--accent-dim); color:var(--accent); }
        .ap-mini-editable .date-month-year-option.active { border-color:var(--accent); background:var(--accent); color:#001018; }
        .ap-mini-nav-btn { width:28px; height:28px; border-radius:8px; background:var(--bg-glass, rgba(255,255,255,0.05)); border:1px solid var(--border, rgba(255,255,255,0.08)); color:var(--text-secondary, #7a8aab); cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
        .ap-mini-nav-btn:hover { background:var(--accent-dim); border-color:var(--accent-glow); color:var(--accent); }
        .ap-mini-nav-btn:disabled { opacity:0.35; cursor:not-allowed; pointer-events:none; }
        .ap-mini-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:2px; }
        .ap-mini-dow { font-size:10px; font-weight:600; color:var(--text-muted, #3d4f6e); text-align:center; padding:4px 0; }
        .ap-mini-day { width:100%; aspect-ratio:1; display:flex; align-items:center; justify-content:center; border-radius:6px; font-size:12px; font-weight:500; color:var(--text-secondary, #7a8aab); cursor:pointer; transition:all 0.15s; border:1.5px solid transparent; position:relative; }
        .ap-mini-day:hover:not(.other-month) { background:var(--bg-elevated, rgba(255,255,255,0.08)); color:var(--text-primary, #fff); }
        .ap-mini-day.other-month { color:var(--text-muted, #3d4f6e); cursor:default; pointer-events:none; }
        .ap-mini-day.has-dot::after { content:''; position:absolute; bottom:2px; left:50%; transform:translateX(-50%); width:3px; height:3px; border-radius:50%; background:var(--accent); }
        .ap-mini-day.is-today { border-color:var(--accent-glow); color:var(--accent); font-weight:700; }
        .ap-mini-day.is-selected { background:var(--accent); color:#041a14 !important; font-weight:700; border-color:transparent; box-shadow:0 0 18px color-mix(in srgb, var(--accent) 30%, transparent); }
        .ap-mini-day.is-selected::after { background:rgba(0,0,0,0.4); }
        .ap-mini-footer { display:flex; align-items:center; justify-content:space-between; margin-top:10px; padding-top:8px; border-top:1px solid var(--border, rgba(255,255,255,0.06)); }
        .ap-mini-footer-btn { font-size:11px; font-weight:600; cursor:pointer; background:none; border:none; font-family:'DM Sans',sans-serif; display:flex; align-items:center; gap:4px; transition:all 0.2s; padding:4px 8px; border-radius:6px; }
        .ap-mini-footer-btn.today-btn { color:var(--blue); }
        .ap-mini-footer-btn.today-btn:hover { background:rgba(59,130,246,0.1); }
        .ap-mini-footer-btn.clear-btn { color:var(--red); }
        .ap-mini-footer-btn.clear-btn:hover { background:rgba(244,63,94,0.1); }
        .ap-mini-footer-btn.close-btn { color:var(--text-secondary, #7a8aab); }
        .ap-mini-footer-btn.close-btn:hover { background:var(--bg-glass, rgba(255,255,255,0.08)); }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(14px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .ap-cal-controls { display:flex; align-items:center; gap:12px; }

        @media (max-width: 1100px) {
          .ap-stats { grid-template-columns:repeat(2,1fr); }
          .ap-calendar-card { padding:22px 22px; }
        }

        @media (max-width: 900px) {
          .ap-cal-top { flex-direction:column; align-items:flex-start; gap:12px; }
          .ap-cal-controls { width:100%; justify-content:space-between; }
          .ap-cal-body { flex-direction:column; }
        }

        @media (max-width: 720px) {
          .ap-stats { grid-template-columns:1fr; }
          .ap-calendar-card { padding:16px 14px; }
          .ap-cal-top { margin-bottom:14px; }
          .ap-cal-title { font-size:15px; }
          .ap-cal-controls { flex-direction:column; align-items:stretch; gap:8px; }
          .ap-cal-nav { width:100%; justify-content:space-between; }
          .ap-cal-month { min-width:0; font-size:13px; }
          .ap-date-input-wrap { width:100%; }
          .ap-date-display-btn { width:100%; justify-content:space-between; }
          .ap-cal-days { gap:6px; }
          .ap-day-cell { padding:10px 6px; border-radius:12px; }
          .ap-day-num { font-size:17px; }
          .ap-mini-cal-popup { left:0; right:auto; width:min(100%, 292px); }
        }
      `}),e.jsxs("div",{className:"page-stack",children:[e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Appointment Management"}),e.jsx("p",{className:"page-subtitle",children:"Schedule and manage patient appointments"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(Pe,{onClick:_e,className:"btn btn-primary",children:[e.jsx(at,{className:"w-4 h-4 mr-2"}),"New Appointment"]})})]}),D.length>0&&e.jsxs("section",{className:"ap-calendar-card ap-booking-requests","aria-labelledby":"pending-bookings-title",children:[e.jsxs("div",{className:"ap-booking-requests-head",children:[e.jsxs("div",{children:[e.jsxs("h2",{id:"pending-bookings-title",className:"ap-booking-requests-title",children:[e.jsx("span",{className:"ap-booking-requests-icon",children:e.jsx(De,{size:17})}),"Pending booking requests"]}),e.jsx("p",{className:"page-subtitle",children:"Review public requests before adding them to the clinic schedule."})]}),e.jsxs("span",{className:"ap-booking-requests-count",children:[D.length," waiting"]})]}),e.jsx("div",{className:"ap-booking-request-list",children:D.map(t=>e.jsxs("div",{className:"ap-booking-request",children:[e.jsxs("div",{className:"ap-booking-request-name",children:[e.jsx("span",{className:"ap-booking-request-avatar",children:t.fullName.trim().charAt(0).toUpperCase()}),e.jsxs("div",{children:[e.jsx("strong",{children:t.fullName}),e.jsx("span",{className:"ap-booking-request-phone",children:t.phone})]})]}),e.jsxs("div",{className:"ap-booking-request-details",children:[e.jsx("span",{className:"ap-booking-request-detail ap-booking-request-service",children:t.service}),e.jsxs("span",{className:"ap-booking-request-detail",children:[e.jsx(De,{size:14}),wa(t.appointmentDate)]}),e.jsxs("span",{className:"ap-booking-request-detail",children:[e.jsx(nt,{size:14}),ja(t.appointmentTime)]}),t.notes&&e.jsxs("span",{className:"ap-booking-request-notes",children:["Note: ",t.notes]}),Q().length>0&&e.jsxs("label",{className:"ap-booking-request-dentist",children:[e.jsx("span",{children:"Assign dentist"}),e.jsxs("select",{value:ye[t.id]??"",onChange:l=>f(b=>({...b,[t.id]:l.target.value?Number(l.target.value):void 0})),disabled:V===t.id,children:[e.jsx("option",{value:"",children:"Choose dentist"}),Q().map(l=>e.jsx("option",{value:l.id,children:l.name},l.id))]})]})]}),e.jsxs("div",{className:"ap-booking-request-actions",children:[e.jsxs(Pe,{variant:"outline",className:"btn ap-booking-request-action decline",disabled:V===t.id,onClick:()=>void se(t,"decline"),children:[e.jsx(aa,{size:14}),"Decline"]}),e.jsxs(Pe,{className:"btn btn-primary ap-booking-request-action confirm",disabled:V===t.id,onClick:()=>void se(t,"confirm"),children:[e.jsx(na,{size:14}),"Confirm"]})]})]},t.id))})]}),e.jsx("div",{className:"ap-stats",children:[{label:"Today",value:U.today,sub:"appointments",color:"var(--accent)",bg:"var(--accent-dim)",icon:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",stroke:"currentColor",strokeWidth:"2"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10",stroke:"currentColor",strokeWidth:"2"})]})},{label:"Scheduled",value:U.scheduled,sub:"this week",color:"var(--blue)",bg:"rgba(59,130,246,0.12)",icon:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M12 6v6l4 2",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})},{label:"Completed",value:U.completed,sub:"this week",color:"var(--green)",bg:"rgba(34,211,160,0.12)",icon:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M20 6L9 17l-5-5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})},{label:"Cancelled",value:U.cancelled,sub:"this week",color:"var(--red)",bg:"rgba(244,63,94,0.12)",icon:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M15 9l-6 6M9 9l6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})}].map((t,l)=>e.jsxs("div",{className:"ap-stat-card",style:{animationDelay:`${l*.05}s`},children:[e.jsxs("div",{className:"ap-stat-top",children:[e.jsx("div",{className:"ap-stat-label",children:t.label}),e.jsx("div",{className:"ap-stat-icon",style:{background:t.bg,color:t.color},children:t.icon})]}),e.jsx("div",{className:"ap-stat-value",children:t.value}),e.jsx("div",{className:"ap-stat-sub",children:t.sub})]},t.label))}),e.jsxs("div",{className:"ap-calendar-card",children:[e.jsxs("div",{className:"ap-cal-top",children:[e.jsx("div",{className:"ap-cal-title",children:"Select Date"}),e.jsxs("div",{className:"ap-cal-controls",children:[e.jsxs("div",{className:"ap-cal-nav",children:[e.jsx("button",{className:"ap-cal-nav-btn",onClick:ue,children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M15 18l-6-6 6-6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),e.jsxs("div",{className:"ap-cal-month",children:[Fe[w[0].getMonth()]," ",w[0].getFullYear(),w[0].getMonth()!==w[6].getMonth()&&` / ${Fe[w[6].getMonth()]}`]}),e.jsx("button",{className:"ap-cal-nav-btn",onClick:He,children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M9 18l6-6-6-6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),e.jsxs("div",{className:"ap-date-input-wrap",children:[e.jsxs("button",{className:`ap-date-display-btn ${ce?"open":""}`,onClick:()=>I(t=>!t),children:[e.jsx(De,{className:"w-4 h-4"}),Fe[p.getMonth()].slice(0,3)," ",p.getDate(),", ",p.getFullYear(),e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",style:{marginLeft:2,opacity:.5},children:e.jsx("path",{d:"M6 9l6 6 6-6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})]}),ce&&e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:199},onClick:()=>I(!1)}),e.jsxs("div",{className:"ap-mini-cal-popup",children:[e.jsxs("div",{className:"ap-mini-cal-header",children:[e.jsx("button",{className:"ap-mini-nav-btn",onClick:Z,children:e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M15 18l-6-6 6-6",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),e.jsx(Xt,{value:v,onChange:K,className:"ap-mini-editable",maxYear:L.getFullYear()}),e.jsx("button",{className:"ap-mini-nav-btn",onClick:Re,disabled:!fe,children:e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M9 18l6-6-6-6",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),e.jsxs("div",{className:"ap-mini-grid",children:[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(t=>e.jsx("div",{className:"ap-mini-dow",children:t},t)),P().map((t,l)=>{const b=he(t.date),A=b===me,R=b===he(L),E=Se.has(b);return e.jsx("div",{className:["ap-mini-day",t.isCurrentMonth?"":"other-month",R&&!A?"is-today":"",A?"is-selected":"",E&&!A?"has-dot":""].join(" "),onClick:()=>{t.isCurrentMonth&&(q(new Date(t.date)),I(!1))},children:t.date.getDate()},l)})]}),e.jsxs("div",{className:"ap-mini-footer",children:[e.jsxs("button",{className:"ap-mini-footer-btn today-btn",onClick:()=>{q(new Date(L)),K(new Date(L.getFullYear(),L.getMonth(),1)),I(!1)},children:[e.jsx("svg",{width:"10",height:"10",viewBox:"0 0 24 24",fill:"none",children:e.jsx("polygon",{points:"12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9",stroke:"currentColor",strokeWidth:"2",fill:"none"})}),"Today"]}),e.jsxs("button",{className:"ap-mini-footer-btn clear-btn",onClick:()=>{q(new Date(L)),I(!1)},children:[e.jsxs("svg",{width:"10",height:"10",viewBox:"0 0 24 24",fill:"none",children:[e.jsx("line",{x1:"5",y1:"5",x2:"19",y2:"19",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"}),e.jsx("line",{x1:"19",y1:"5",x2:"5",y2:"19",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"})]}),"Clear"]}),e.jsxs("button",{className:"ap-mini-footer-btn close-btn",onClick:()=>I(!1),children:[e.jsx("svg",{width:"10",height:"10",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M18 6L6 18M6 6l12 12",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"})}),"Close"]})]})]})]})]})]})]}),e.jsx("div",{className:"ap-cal-body",children:e.jsx("div",{className:"ap-cal-days",children:w.map((t,l)=>e.jsxs("div",{className:`ap-day-cell ${g(t)&&!j(t)?"today":""} ${j(t)?"selected":""}`,onClick:()=>k(new Date(t)),children:[e.jsx("div",{className:"ap-day-name",children:Ue[t.getDay()]}),e.jsx("div",{className:"ap-day-num",children:t.getDate()}),e.jsx("div",{className:"ap-day-dots",children:N(t)&&e.jsx("div",{className:"ap-day-dot"})})]},l))})})]}),e.jsx("style",{children:`
          .ap-list-card { background:var(--bg-surface, #0d1526); border:1px solid var(--border, rgba(255,255,255,0.07)); border-radius:var(--radius, 14px); overflow:hidden; animation: fadeUp 0.4s ease-out 0.1s backwards; }
          .ap-list-header { padding:20px 20px 0; border-bottom:1px solid var(--border, rgba(255,255,255,0.07)); }
          .ap-list-title-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; gap:10px; }
          .ap-list-title { font-family:'Outfit',sans-serif; font-size:16px; font-weight:700; color:var(--text-primary, #f0f4ff); letter-spacing:-0.2px; }
          .ap-list-count { font-size:13px; color:var(--text-secondary, #7a8aab); display:inline-flex; align-items:center; gap:8px; white-space:nowrap; }

          .ap-filters { display:flex; gap:8px; flex-wrap:wrap; padding-bottom:16px; }
          .ap-filter-btn { height:42px; padding:0 14px; border-radius:10px; font-size:13px; font-weight:500; font-family:'DM Sans',sans-serif; cursor:pointer; transition:all 0.18s; border:1px solid var(--border, rgba(255,255,255,0.07)); background:transparent; color:var(--text-secondary, #7a8aab); display:inline-flex; align-items:center; gap:8px; }
          .ap-filter-btn:hover { border-color:var(--border-bright, rgba(255,255,255,0.13)); color:var(--text-primary, #f0f4ff); background:var(--bg-glass, rgba(255,255,255,0.035)); }
          .ap-filter-btn.active { background:var(--accent); border-color:transparent; color:#0a1520; font-weight:700; box-shadow:0 0 18px rgba(0,229,204,0.25); }
          .ap-filter-count { min-width:22px; height:22px; padding:0 7px; border-radius:999px; font-size:11px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; background:var(--bg-elevated, #111d35); color:var(--text-secondary, #7a8aab); border:1px solid var(--border, rgba(255,255,255,0.07)); }
          .ap-filter-btn.active .ap-filter-count { background:color-mix(in srgb, #0a1520 24%, transparent); color:#0a1520; border-color:transparent; }

          .ap-appt-list { padding:14px 20px 18px; display:flex; flex-direction:column; gap:8px; }
          .ap-appt-item { display:flex; align-items:center; gap:16px; padding:14px 20px; transition:all 0.2s; border:1px solid var(--border, rgba(255,255,255,0.07)); border-radius:10px; background:var(--bg-elevated, #111d35); }
          .ap-appt-item:hover { border-color:var(--border-bright, rgba(255,255,255,0.13)); }
          .ap-time-col { display:flex; flex-direction:column; align-items:flex-end; min-width:72px; gap:2px; flex-shrink:0; text-align:right; }
          .ap-time { font-family:'Outfit',sans-serif; font-size:14px; font-weight:700; color:var(--text-primary, #f0f4ff); white-space:nowrap; }
          .ap-duration { font-size:11px; color:var(--text-muted, #3d4f6e); }
          .ap-divider { width:1px; height:36px; background:var(--border, rgba(255,255,255,0.07)); flex-shrink:0; }
          .ap-patient-avatar { width:38px; height:38px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; color:#fff; flex-shrink:0; }
          .ap-appt-info { flex:1; min-width:0; }
          .ap-patient-name { font-size:14px; font-weight:600; color:var(--text-primary, #f0f4ff); margin-bottom:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
          .ap-procedure { font-size:12px; color:var(--text-secondary, #7a8aab); }
          .ap-doctor { font-size:13px; color:var(--text-secondary, #7a8aab); margin-left:auto; padding:0 8px; white-space:nowrap; flex-shrink:0; min-width:60px; text-align:right; }
          .ap-status-badge { min-height:28px; padding:4px 10px; border-radius:20px; font-size:12px; font-weight:600; display:flex; align-items:center; gap:5px; white-space:nowrap; flex-shrink:0; border:1px solid transparent; }
          .ap-status-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
          .ap-actions { display:flex; gap:4px; flex-shrink:0; }
          .ap-action-btn { width:30px; height:30px; border-radius:8px; border:1px solid var(--border, rgba(255,255,255,0.07)); background:transparent; color:var(--text-secondary, #7a8aab); cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.15s; }
          .ap-action-btn:hover { border-color:var(--border-bright, rgba(255,255,255,0.13)); background:var(--bg-glass, rgba(255,255,255,0.035)); color:var(--text-primary, #f0f4ff); }
          .ap-action-btn.complete { color:var(--accent); }
          .ap-action-btn.edit { color:var(--blue); }
          .ap-action-btn.danger { color:var(--red); }
          .ap-action-btn.complete:hover { border-color:color-mix(in srgb, var(--accent) 38%, transparent); background:color-mix(in srgb, var(--accent) 14%, transparent); color:var(--accent); }
          .ap-action-btn.edit:hover { border-color:color-mix(in srgb, var(--blue) 38%, transparent); background:color-mix(in srgb, var(--blue) 14%, transparent); color:var(--blue); }
          .ap-action-btn.danger:hover { border-color:color-mix(in srgb, var(--red) 38%, transparent); background:color-mix(in srgb, var(--red) 14%, transparent); color:var(--red); }

          .ap-skeleton { cursor:default; }
          .ap-skel-line { height: 12px; border-radius: 6px; background: var(--bg-glass, rgba(255,255,255,0.08)); animation: apPulse 1.2s ease-in-out infinite; }
          .ap-skel-line.sm { width: 60px; }
          .ap-skel-line.md { width: 120px; }
          .ap-skel-line.xl { width: 220px; }

          .ap-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:64px 32px; gap:16px; }
          .ap-empty-icon { width:64px; height:64px; border-radius:18px; background:var(--bg-glass, rgba(255,255,255,0.035)); border:1px solid var(--border, rgba(255,255,255,0.07)); display:flex; align-items:center; justify-content:center; color:var(--text-muted, #3d4f6e); }
          .ap-empty-title { font-family:'Outfit',sans-serif; font-size:18px; font-weight:700; color:var(--text-muted, #3d4f6e); }
          .ap-empty-sub { font-size:14px; color:var(--text-muted, #3d4f6e); text-align:center; max-width:280px; }
          .ap-empty-btn { display:flex; align-items:center; gap:8px; height:42px; padding:0 20px; background:var(--accent-dim); border:1.5px solid var(--accent-glow); border-radius:10px; color:var(--accent); font-size:14px; font-weight:600; font-family:'DM Sans',sans-serif; cursor:pointer; transition:all 0.2s; margin-top:8px; }
          .ap-empty-btn:hover { background:var(--accent-dim); }

          @media (max-width: 1080px) {
            .ap-appt-item { flex-wrap: wrap; }
            .ap-time-col { min-width: auto; align-items: flex-start; }
            .ap-divider { display: none; }
            .ap-doctor { margin-left: 0; padding: 0; min-width: auto; text-align: left; }
            .ap-status-badge { margin-left: auto; }
            .ap-actions { margin-left: auto; }
          }

          @media (max-width: 900px) {
            .ap-appt-item { gap: 12px; padding: 14px 14px; }
            .ap-time-col { width: 100%; flex-direction: row; align-items: center; justify-content: flex-start; gap: 10px; }
            .ap-time { font-size: 15px; }
            .ap-duration { font-size: 12px; }
            .ap-appt-info { flex-basis: calc(100% - 62px); }
            .ap-doctor { width: auto; }
            .ap-status-badge { margin-left: 0; }
            .ap-actions { margin-left: auto; }
          }

          @media (max-width: 720px) {
            .ap-list-header { padding:18px 16px 14px; }
            .ap-list-title-row { flex-direction: column; align-items: flex-start; gap: 6px; }
            .ap-list-title { font-size:16px; }
            .ap-list-count { font-size:12px; }
            .ap-filters { gap:6px; flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
            .ap-filters::-webkit-scrollbar { height: 6px; }
            .ap-filters::-webkit-scrollbar-thumb { background: var(--border-bright, rgba(255,255,255,0.18)); border-radius: 999px; }
            .ap-filter-btn { height:38px; padding:0 10px; border-radius:10px; flex-shrink: 0; }
            .ap-filter-count { min-width:18px; height:18px; font-size:10px; padding:0 5px; }
            .ap-appt-list { padding:14px 12px; gap:8px; }
            .ap-appt-item { padding:14px 12px; border-radius:10px; }
            .ap-patient-avatar { width: 42px; height: 42px; border-radius: 12px; font-size: 13px; }
            .ap-patient-name { font-size: 14px; }
            .ap-procedure { font-size: 12px; }
            .ap-doctor { font-size: 12px; }
            .ap-status-badge { height: 30px; padding: 0 10px; font-size: 12px; }
            .ap-action-btn { width: 34px; height: 34px; border-radius: 10px; }
          }

          @media (max-width: 560px) {
            .ap-appt-item { gap: 10px; }
            .ap-appt-info { flex-basis: 100%; order: 4; }
            .ap-doctor { order: 5; }
            .ap-status-badge { order: 6; }
            .ap-actions { order: 7; width: 100%; justify-content: flex-end; margin-left: 0; }
          }

          @keyframes apPulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.3; }
            100% { opacity: 0.6; }
          }
        `}),e.jsxs("div",{className:"ap-list-card",children:[e.jsxs("div",{className:"ap-list-header",children:[e.jsxs("div",{className:"ap-list-title-row",children:[e.jsxs("div",{className:"ap-list-title",children:["Appointments for ",ze()]}),e.jsxs("div",{className:"ap-list-count",children:[e.jsx(De,{className:"w-4 h-4"}),x.all," appointment",x.all!==1?"s":""]})]}),e.jsx("div",{className:"ap-filters",children:["all","scheduled","completed","cancelled"].map(t=>e.jsxs("button",{className:`ap-filter-btn ${z===t?"active":""}`,onClick:()=>M(t),children:[t==="all"?"All":xt[t].label,e.jsx("span",{className:"ap-filter-count",children:x[t]})]},t))})]}),d&&a.length===0?e.jsx("div",{className:"ap-appt-list",children:[0,1,2].map(t=>e.jsxs("div",{className:"ap-appt-item ap-skeleton",children:[e.jsxs("div",{className:"ap-time-col",children:[e.jsx("div",{className:"ap-skel-line sm"}),e.jsx("div",{className:"ap-skel-line sm"})]}),e.jsx("div",{className:"ap-divider"}),e.jsx("div",{className:"ap-patient-avatar",style:{background:"var(--bg-glass, rgba(255,255,255,0.06))"}}),e.jsxs("div",{className:"ap-appt-info",children:[e.jsx("div",{className:"ap-skel-line xl"}),e.jsx("div",{className:"ap-skel-line md",style:{marginTop:8}})]}),e.jsx("div",{className:"ap-doctor",children:e.jsx("div",{className:"ap-skel-line md"})}),e.jsx("div",{className:"ap-status-badge",style:{background:"var(--bg-glass, rgba(255,255,255,0.05))"},children:e.jsx("div",{className:"ap-skel-line sm"})}),e.jsxs("div",{className:"ap-actions",children:[e.jsx("div",{className:"ap-action-btn"}),e.jsx("div",{className:"ap-action-btn"}),e.jsx("div",{className:"ap-action-btn"})]})]},t))}):h?e.jsxs("div",{className:"ap-empty",children:[e.jsx("div",{className:"ap-empty-icon",children:e.jsx(De,{className:"w-6 h-6"})}),e.jsx("div",{className:"ap-empty-title",children:h}),e.jsx("div",{className:"ap-empty-sub",children:"There was a problem loading appointments for this date."})]}):Ne.length===0?e.jsxs("div",{className:"ap-empty",children:[e.jsx("div",{className:"ap-empty-icon",children:e.jsx(De,{className:"w-6 h-6"})}),e.jsx("div",{className:"ap-empty-title",children:"No appointments found"}),e.jsx("div",{className:"ap-empty-sub",children:"There are no appointments scheduled for this date."}),e.jsxs("button",{className:"ap-empty-btn",onClick:_e,children:[e.jsx(at,{className:"w-4 h-4"}),"Schedule Appointment"]})]}):e.jsx("div",{className:"ap-appt-list",children:Ne.map(t=>{const l=xt[t.status];return e.jsxs("div",{className:"ap-appt-item",children:[e.jsxs("div",{className:"ap-time-col",children:[e.jsx("div",{className:"ap-time",children:t.time}),e.jsx("div",{className:"ap-duration",children:t.duration})]}),e.jsx("div",{className:"ap-divider"}),e.jsx("div",{className:"ap-patient-avatar",style:{background:t.avatarGradient,color:"#ffffff",overflow:"hidden"},children:t.avatarPhotoUrl?e.jsx("img",{src:t.avatarPhotoUrl,alt:t.patientName,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}):t.initials}),e.jsxs("div",{className:"ap-appt-info",children:[e.jsx("div",{className:"ap-patient-name",children:t.patientName}),e.jsx("div",{className:"ap-procedure",children:t.procedure})]}),e.jsx("div",{className:"ap-doctor",children:t.doctor}),e.jsxs("div",{className:"ap-status-badge",style:{background:l.bg,color:l.color,borderColor:l.border},children:[e.jsx("div",{className:"ap-status-dot",style:{background:l.dot}}),l.label]}),e.jsx("div",{className:"ap-actions",children:t.raw.status==="scheduled"?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"ap-action-btn complete",title:"Mark complete",onClick:()=>Ce(t.id,"completed"),children:e.jsx(st,{className:"w-4 h-4"})}),e.jsx("button",{className:"ap-action-btn edit",title:"Edit",onClick:()=>wt(t.raw),children:e.jsx(sa,{className:"w-4 h-4"})}),e.jsx("button",{className:"ap-action-btn danger",title:"Cancel",onClick:()=>Ce(t.id,"cancelled"),children:e.jsx(it,{className:"w-4 h-4"})})]}):e.jsx("button",{className:"ap-action-btn danger",title:"Delete",onClick:()=>jt(t.id),children:e.jsx(ia,{className:"w-4 h-4"})})})]},t.id)})})]}),e.jsxs("div",{className:"panel past-attention-panel",children:[e.jsxs("div",{className:"past-attention-head",children:[e.jsxs("div",{className:"past-attention-head-left",children:[e.jsx(ra,{className:"past-attention-alert-icon w-5 h-5"}),e.jsxs("div",{children:[e.jsxs("div",{className:"past-attention-title-row",children:[e.jsx("div",{className:"panel-title",children:"Past Appointments Needing Attention"}),r.length>0&&e.jsx("span",{className:"past-attention-count",children:r.length})]}),e.jsx("div",{className:"panel-sub",children:"These past appointments are still marked as scheduled."})]})]}),r.length>0&&e.jsxs("div",{className:"past-attention-requires",children:[e.jsx("span",{className:"past-attention-pulse-dot"}),"Requires action"]})]}),e.jsx("div",{className:"past-attention-topbar"}),e.jsx("div",{className:"panel-body",children:r.length===0?e.jsx("div",{className:"past-appt-empty",children:e.jsxs("div",{children:[e.jsx("div",{className:"past-appt-empty-title",children:"All caught up!"}),e.jsx("div",{className:"cell-muted",children:"No past scheduled appointments need attention."})]})}):e.jsx("div",{className:"past-appt-list",children:r.map(t=>{const l=Me(X)??new Date(L),b=Me(t.appointmentDate)??l,A=Me(t.appointmentDate),R=Math.max(1,Math.floor((l.getTime()-b.getTime())/864e5)),E=t.appointmentDate===X?"Today overdue":`${R}d overdue`,$=Ge({patientId:t.patientId,patientName:t.patientName,photoUrl:we.get(t.patientId)?.photoUrl});return e.jsxs("div",{className:"past-appt-card",children:[e.jsxs("div",{className:"past-appt-main",children:[e.jsx("div",{className:"past-appt-avatar",style:{background:$.gradient,overflow:"hidden"},children:$.photoUrl?e.jsx("img",{src:$.photoUrl,alt:t.patientName,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}):$.initials}),e.jsxs("div",{className:"past-appt-copy",children:[e.jsx("div",{className:"past-appt-name",children:t.patientName}),e.jsxs("div",{className:"past-appt-meta-row",children:[e.jsxs("span",{className:"past-appt-date",children:[e.jsx(nt,{className:"w-4 h-4"}),A?A.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):t.appointmentDate," ","· ",gt(t.appointmentTime)]}),e.jsx("span",{className:"past-appt-procedure",children:t.purpose||"General"}),e.jsx("span",{className:"past-appt-dentist",children:t.dentistName||"N/A"})]})]})]}),e.jsxs("div",{className:"past-appt-actions-wrap",children:[e.jsx("span",{className:"past-appt-overdue",children:E}),e.jsx("div",{className:"past-appt-actions-divider"}),e.jsxs("div",{className:"past-appt-actions",children:[e.jsxs("button",{className:"past-appt-btn success",onClick:()=>Ce(t.id,"completed"),type:"button",children:[e.jsx(st,{className:"w-4 h-4"}),"Complete"]}),e.jsxs("button",{className:"past-appt-btn warning",onClick:()=>Ce(t.id,"no-show"),type:"button",children:[e.jsx(oa,{className:"w-4 h-4"}),"No Show"]}),e.jsxs("button",{className:"past-appt-btn danger",onClick:()=>Ce(t.id,"cancelled"),type:"button",children:[e.jsx(it,{className:"w-4 h-4"}),"Cancel"]})]})]})]},t.id)})})})]})]}),e.jsx(Lt,{open:ae!==null,onOpenChange:t=>!t&&de(null),children:e.jsxs(Bt,{className:"dialog-panel",children:[e.jsxs(Ut,{className:"dialog-head",children:[e.jsx(Wt,{className:"panel-title",children:"Delete Appointment"}),e.jsx(Yt,{className:"panel-sub",children:"Are you sure you want to delete this appointment?"})]}),e.jsxs(Kt,{className:"dialog-foot",children:[e.jsx(Ht,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(_t,{onClick:Nt,className:"btn btn-danger",children:"Delete"})]})]})}),e.jsx(ba,{open:ee,onClose:()=>{te(!1),W(null)},appointment:F,defaultDate:me})]})}export{qa as AppointmentsPage,qa as default};
