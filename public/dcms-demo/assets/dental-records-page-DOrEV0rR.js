import{r as l,j as e}from"./vendor-B4Lmo-tP.js";import{k as Le,a as Me,c as da,b as na,s as Ue,d as oa,n as Oe,e as M,r as ca}from"./index-BCZ_PaPs.js";import{u as Ve,S as K,a as X,b as q,c as J,d as k}from"./select-BHszKDL9.js";import{D as ue,a as ve,b as fe,c as be,I as A,B as C,d as je,A as ma,e as pa,f as xa,g as ha,h as ga,i as ua,j as va,k as fa}from"./alert-dialog-C7LcDuP1.js";import{L as f}from"./label-Bgbp_wps.js";import{D as Ne}from"./date-picker-BPN4hNGm.js";import{f as Te,B as ba}from"./loading-states-8sqwPJAT.js";import{T as ja}from"./textarea-CK8WR_tO.js";import{F as U,U as Na,S as wa,b as ya,c as Da,k as Sa,P as ke,T as He,l as De,D as Ca,m as $e,n as Ia,i as ze,X as Ta,e as ka}from"./icons-DCYerX4F.js";import{C as Se,a as Pa,b as Ra,c as Ce}from"./card-BNttwI5v.js";import"./ui-BG6isVGV.js";import"./dates-DgIbn_Pt.js";import"./radix-DkBJ0sSL.js";const Ie=[{value:"CARIES",label:"Dental Caries"},{value:"GINGIVITIS",label:"Gingivitis"},{value:"PERIODONTITIS",label:"Periodontitis"},{value:"PULPITIS",label:"Pulpitis"},{value:"ABSCESS",label:"Dental Abscess"},{value:"MALOCCLUSION",label:"Malocclusion"},{value:"IMPACTION",label:"Tooth Impaction"},{value:"SENSITIVITY",label:"Tooth Sensitivity"},{value:"EROSION",label:"Enamel Erosion"},{value:"BRUXISM",label:"Bruxism (Teeth Grinding)"},{value:"TMJ",label:"TMJ Disorder"},{value:"ORAL_ULCER",label:"Oral Ulcer"},{value:"HEALTHY",label:"Healthy / No Issues"},{value:"OTHER",label:"Other"}],Ea="Asia/Manila",se=(i=new Date)=>{const n=new Intl.DateTimeFormat("en-US",{timeZone:Ea,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(i),o=n.find(N=>N.type==="year")?.value??"0000",b=n.find(N=>N.type==="month")?.value??"01",I=n.find(N=>N.type==="day")?.value??"01";return`${o}-${b}-${I}`};function Aa({open:i,onClose:n}){const{addDentalRecord:o,addTreatment:b}=Le(),{patients:I}=Me(),{user:N}=da(),{dentists:Pe,fetchDentists:ie,getActiveDentists:le}=Ve(),{procedures:O,fetchProcedures:de}=na(),[ne,$]=l.useState(!1),[oe,j]=l.useState(null),[u,V]=l.useState([]),[z,ce]=l.useState(!1),[P,Z]=l.useState(""),H=le(),me=l.useMemo(()=>Ue(I),[I]),h=l.useMemo(()=>oa(O),[O]),T=(t,s)=>{V(s?d=>[...d,t]:d=>d.filter(S=>S!==t))};l.useEffect(()=>{i&&(ie(),de())},[ie,de,i]);const[c,y]=l.useState({patientId:"",diagnosis:"",notes:"",recordDate:se(),dentistId:""}),[m,D]=l.useState([{procedure:"",customProcedure:"",cost:"",treatmentDate:se()}]),Q=()=>{D([...m,{procedure:"",customProcedure:"",cost:"",treatmentDate:se()}])},B=t=>{D(m.filter((s,d)=>d!==t))},F=(t,s,d)=>{const S=[...m];S[t][s]=d,D(S)},pe=async t=>{if(t.preventDefault(),j(null),!c.recordDate){j("Please select a record date.");return}const s=I.find(p=>p.id===parseInt(c.patientId));if(!s||!N){j("Please select a patient and ensure you are signed in.");return}const d=H.find(p=>p.id.toString()===c.dentistId);if(!d){j("Please select a dentist.");return}if(u.length===0){j("Please select at least one diagnosis.");return}if(u.includes("OTHER")&&!P.trim()){j("Please specify the custom diagnosis.");return}const S=u.filter(p=>p!=="OTHER").map(p=>Ie.find(ae=>ae.value===p)?.label||p);u.includes("OTHER")&&P.trim()&&S.push(P.trim()),$(!0);const ee=await o({patientId:s.id,patientName:Te(s.firstName,s.lastName,s.middleName),dentistId:d.id,dentistName:d.name,diagnosis:S.join(", "),notes:c.notes,recordDate:c.recordDate});if(!ee){$(!1),j("Failed to save dental record. Please try again.");return}for(const p of m)if(p.procedure){let Y;if(p.procedure==="OTHER"){if(!p.customProcedure.trim()){$(!1),j("Please specify the custom procedure.");return}Y=p.customProcedure.trim()}else Y=h.find(W=>Oe(W.code)===Oe(p.procedure))?.label||p.procedure;if(!await b(ee,{procedure:Y,cost:parseFloat(p.cost)||0,treatmentDate:p.treatmentDate,tooth:""})){$(!1),j("Failed to save one or more treatments.");return}}y({patientId:"",diagnosis:"",notes:"",recordDate:se(),dentistId:""}),D([{procedure:"",customProcedure:"",cost:"",treatmentDate:se()}]),V([]),Z(""),$(!1),M.success("Dental record added."),n()};return e.jsx(ue,{open:i,onOpenChange:n,children:e.jsxs(ve,{className:"dialog-panel max-w-3xl max-h-[90vh] overflow-hidden",children:[e.jsx("style",{children:`
          .drd-form {
            display: flex;
            flex-direction: column;
            gap: 0;
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }

          .dialog-head + .drd-form {
            padding: 0;
            overflow: hidden;
          }

          .drd-body {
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

          .drd-section {
            padding: 24px 0;
            border-bottom: 1px solid var(--dialog-border);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .drd-section:last-of-type {
            border-bottom: none;
            padding-bottom: 0;
          }

          .drd-section-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--dialog-accent);
          }

          .drd-section-title svg {
            color: var(--dialog-accent);
          }

          .drd-panel {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 12px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .drd-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .drd-grid-3 {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }

          .drd-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .drd-field-tight {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .drd-diagnosis-wrap {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 10px;
            overflow: hidden;
          }

          .drd-diagnosis-trigger {
            width: 100%;
            padding: 12px 14px;
            border: none;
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

          .drd-diagnosis-trigger:hover {
            background: var(--bg-glass);
          }

          .drd-diagnosis-placeholder {
            color: var(--dialog-muted);
            font-size: 14px;
          }

          .drd-diagnosis-body {
            border-top: 1px solid var(--dialog-border);
            padding: 12px;
          }

          .drd-custom-wrap {
            margin-top: 12px;
            padding-top: 12px;
            border-top: 1px solid var(--dialog-border);
          }

          .drd-treatment-card {
            padding: 14px;
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .drd-error {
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

          @media (max-width: 860px) {
            .drd-grid-2,
            .drd-grid-3 {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 760px) {
            .drd-body {
              padding: 0 20px;
            }
          }
        `}),e.jsx(fe,{className:"dialog-head",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"dialog-icon",children:e.jsx(U,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx(be,{className:"dialog-title",children:"New Dental Record"}),e.jsx("p",{className:"dialog-subtitle",children:"Create a new dental examination record"})]})]})}),e.jsxs("form",{noValidate:!0,onSubmit:pe,className:"drd-form",children:[e.jsxs("div",{className:"drd-body",children:[e.jsxs("div",{className:"drd-section",children:[e.jsxs("div",{className:"drd-section-title",children:[e.jsx(Na,{className:"w-4 h-4"}),e.jsx("span",{children:"Patient & Dentist Information"})]}),e.jsx("div",{className:"drd-panel",children:e.jsxs("div",{className:"drd-grid-2",children:[e.jsxs("div",{className:"drd-field",children:[e.jsx(f,{htmlFor:"patientId",children:"Patient *"}),e.jsxs(K,{typeahead:!0,value:c.patientId,onValueChange:t=>y({...c,patientId:t}),children:[e.jsx(X,{id:"patientId",className:"bg-white",children:e.jsx(q,{placeholder:"Select patient"})}),e.jsx(J,{children:me.map(t=>e.jsx(k,{value:t.id.toString(),searchText:`${t.firstName} ${t.lastName} ${t.middleName??""} ${t.lastName} ${t.firstName} ${t.contactNo}`,children:Te(t.firstName,t.lastName,t.middleName)},t.id))})]})]}),e.jsxs("div",{className:"drd-field",children:[e.jsx(f,{htmlFor:"dentistId",children:"Dentist *"}),e.jsxs(K,{typeahead:!0,value:c.dentistId,onValueChange:t=>y({...c,dentistId:t}),children:[e.jsx(X,{id:"dentistId",className:"bg-white",children:e.jsx(q,{placeholder:"Select dentist"})}),e.jsx(J,{children:H.map(t=>e.jsx(k,{value:t.id.toString(),searchText:t.name,children:t.name},t.id))})]})]})]})})]}),e.jsxs("div",{className:"drd-section",children:[e.jsxs("div",{className:"drd-section-title",children:[e.jsx(wa,{className:"w-4 h-4"}),e.jsx("span",{children:"Examination Details"})]}),e.jsxs("div",{className:"drd-panel",children:[e.jsxs("div",{className:"drd-field",children:[e.jsx(f,{htmlFor:"recordDate",children:"Record Date *"}),e.jsx(Ne,{id:"recordDate",value:c.recordDate,onChange:t=>y({...c,recordDate:t}),required:!0})]}),e.jsxs("div",{className:"drd-field",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(f,{children:"Diagnosis *"}),u.length>0&&e.jsxs("span",{className:"procedure-count",children:[u.length," selected"]})]}),e.jsxs("div",{className:"drd-diagnosis-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>ce(!z),className:"drd-diagnosis-trigger",children:[e.jsx("span",{className:"flex-1",children:u.length>0?e.jsxs("span",{className:"flex flex-wrap gap-1",children:[u.slice(0,3).map(t=>{const s=Ie.find(d=>d.value===t);return e.jsx("span",{className:"procedure-pill",children:s?.label||t},t)}),u.length>3&&e.jsxs("span",{className:"procedure-pill muted",children:["+",u.length-3," more"]})]}):e.jsx("span",{className:"drd-diagnosis-placeholder",children:"Select diagnoses..."})}),z?e.jsx(ya,{className:"h-4 w-4 drd-diagnosis-placeholder flex-shrink-0"}):e.jsx(Da,{className:"h-4 w-4 drd-diagnosis-placeholder flex-shrink-0"})]}),z&&e.jsxs("div",{className:"drd-diagnosis-body",children:[e.jsx("div",{className:"procedure-chip-grid",children:Ie.map(t=>{const s=u.includes(t.value);return e.jsxs("button",{type:"button",className:`procedure-chip${s?" selected":""}`,onClick:()=>T(t.value,!s),children:[s&&e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",children:e.jsx("path",{d:"M3 8L6 11L13 4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),t.label]},t.value)})}),u.includes("OTHER")&&e.jsx("div",{className:"drd-custom-wrap",children:e.jsx(A,{placeholder:"Specify custom diagnosis...",value:P,onChange:t=>Z(t.target.value)})})]})]})]}),e.jsxs("div",{className:"drd-field",children:[e.jsx(f,{htmlFor:"notes",children:"Dentist Notes"}),e.jsx(ja,{id:"notes",value:c.notes,onChange:t=>y({...c,notes:t.target.value}),rows:3,placeholder:"Enter detailed notes about the examination and recommendations..."})]})]})]}),e.jsxs("div",{className:"drd-section",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3",children:[e.jsxs("div",{className:"drd-section-title",children:[e.jsx(Sa,{className:"w-4 h-4"}),e.jsx("span",{children:"Treatments"})]}),e.jsxs(C,{type:"button",size:"sm",variant:"outline",onClick:Q,className:"btn btn-ghost h-9 px-3",children:[e.jsx(ke,{className:"w-4 h-4 mr-1"}),"Add Treatment"]})]}),m.map((t,s)=>e.jsxs("div",{className:"drd-treatment-card",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("p",{className:"text-sm font-medium text-[var(--dialog-accent)]",children:["Treatment ",s+1]}),m.length>1&&e.jsx(C,{type:"button",size:"sm",variant:"ghost",onClick:()=>B(s),className:"btn btn-ghost h-8 w-8 p-0",children:e.jsx(He,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"drd-grid-3",children:[e.jsxs("div",{className:"drd-field-tight",children:[e.jsx(f,{htmlFor:`procedure-${s}`,children:"Procedure"}),e.jsxs(K,{value:t.procedure,onValueChange:d=>F(s,"procedure",d),children:[e.jsx(X,{children:e.jsx(q,{placeholder:"Select procedure"})}),e.jsx(J,{children:h.map(d=>e.jsx(k,{value:d.code,children:d.label},d.code))})]})]}),e.jsxs("div",{className:"drd-field-tight",children:[e.jsx(f,{htmlFor:`cost-${s}`,children:"Cost (PHP)"}),e.jsx(A,{id:`cost-${s}`,className:"bg-white",type:"number",min:"0",step:"0.01",value:t.cost,onChange:d=>F(s,"cost",d.target.value),placeholder:"0.00"})]}),e.jsxs("div",{className:"drd-field-tight",children:[e.jsx(f,{htmlFor:`treatmentDate-${s}`,children:"Date"}),e.jsx(Ne,{id:`treatmentDate-${s}`,value:t.treatmentDate,onChange:d=>F(s,"treatmentDate",d)})]})]}),t.procedure==="OTHER"&&e.jsxs("div",{className:"drd-field-tight",children:[e.jsx(f,{htmlFor:`customProcedure-${s}`,children:"Specify Procedure"}),e.jsx(A,{id:`customProcedure-${s}`,className:"bg-white",value:t.customProcedure,onChange:d=>F(s,"customProcedure",d.target.value),placeholder:"Enter custom procedure..."})]})]},s))]}),oe&&e.jsxs("div",{className:"drd-error",children:[e.jsx("div",{className:"w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-red-600 text-xs",children:"!"})}),oe]})]}),e.jsxs(je,{className:"dialog-foot gap-2 sm:gap-0",children:[e.jsx(C,{type:"button",variant:"outline",onClick:n,className:"btn btn-ghost",children:"Cancel"}),e.jsx(C,{type:"submit",disabled:ne,className:"btn btn-primary",children:e.jsx(ba,{loading:ne,idleLabel:"Save Record",loadingLabel:"Saving..."})})]})]})]})})}const re=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,Oa=/^(\d{4})-(\d{2})-(\d{2})$/,w=i=>{if(!i)return null;const n=i.match(Oa);if(n){const b=Number(n[1]),I=Number(n[2]),N=Number(n[3]);return new Date(b,I-1,N,12,0,0,0)}const o=new Date(i);return Number.isNaN(o.getTime())?null:o},$a=i=>{const n=["#00e5cc","#60a5fa","#a78bfa","#f472b6","#fbbf24","#34d399","#fb923c"];let o=0;for(let b=0;b<i.length;b+=1)o=i.charCodeAt(b)+((o<<5)-o);return n[Math.abs(o)%n.length]},_=i=>`₱${i.toLocaleString()}`,ge=i=>{const n=w(i);return n?n.getTime():0},Fe=(i,n)=>{const o=ge(n.recordDate)-ge(i.recordDate);if(o!==0)return o;const b=ge(n.createdAt)-ge(i.createdAt);return b!==0?b:n.id-i.id};function Ja({openRecordFocus:i,onOpenRecordFocusHandled:n}={}){const{dentalRecords:o,fetchDentalRecords:b,updateTreatment:I,updateDentalRecord:N,deleteDentalRecord:Pe,loading:ie,error:le}=Le(),{patients:O}=Me(),{dentists:de,fetchDentists:ne,getActiveDentists:$}=Ve(),[oe,j]=l.useState(!1),[u,V]=l.useState("all"),[z,ce]=l.useState("all"),[P,Z]=l.useState(""),[H,me]=l.useState(""),[h,T]=l.useState(null),[c,y]=l.useState(null),[m,D]=l.useState({diagnosis:"",notes:"",recordDate:"",dentistId:""}),[Q,B]=l.useState(null),[F,pe]=l.useState(""),[t,s]=l.useState(""),[d,S]=l.useState(!1),[ee,p]=l.useState(!1),[Y,ae]=l.useState(null),[W,we]=l.useState(null),Re=$(),ye=Re.length>0?Re:de,Be=l.useMemo(()=>Ue(O),[O]),Ye=l.useMemo(()=>new Map(O.map(a=>[a.id,a])),[O]),We=a=>{if(!a)return new Date().toISOString().split("T")[0];const r=w(a);return r?re(r):a.split("T")[0]??a},Ge=a=>{B(a),pe(a.cost.toString()),s(a.procedure)},_e=a=>{y(a),D({diagnosis:a.diagnosis??"",notes:a.notes??"",recordDate:We(a.recordDate||a.createdAt),dentistId:a.dentistId?a.dentistId.toString():""})},Ke=async()=>{if(!c)return;p(!0);const a=ye.find(g=>g.id.toString()===m.dentistId),r=await N(c.id,{diagnosis:m.diagnosis,notes:m.notes,recordDate:m.recordDate,dentistId:a?.id??c.dentistId,dentistName:a?.name??c.dentistName});if(p(!1),!r){M.error("Failed to update dental record.","Please try again.");return}M.success("Dental record updated."),y(null)},Xe=a=>{we(a.id)},qe=async()=>{if(!W)return;ae(W);const a=await Pe(W);if(ae(null),!a){M.error("Failed to delete dental record.","Please try again.");return}M.success("Dental record deleted."),we(null)},Je=async()=>{if(!Q)return;S(!0);const a=await I(Q.id,{cost:parseFloat(F)||0,procedure:t});if(S(!1),!a){M.error("Failed to update treatment.","Please try again.");return}M.success("Treatment updated."),B(null)};l.useEffect(()=>{b(),ne()},[]),l.useEffect(()=>{if(!i)return;const a=Number(i.patientId);if(Number.isNaN(a)){n?.();return}const r=a.toString();V(r),ce("all"),Z(i.serviceDate||""),me("");const g=[...o].filter(L=>L.patientId===a).sort(Fe),E=(i.serviceDate?g.find(L=>{const te=w(L.recordDate||L.createdAt);return te!==null&&re(te)===i.serviceDate}):void 0)??g[0];E&&T(E),n?.()},[o,n,i]);const R=new Date,Ze=re(R),G=new Date(R);G.setDate(R.getDate()-(R.getDay()+6)%7),G.setHours(0,0,0,0);const xe=new Date(G);xe.setDate(G.getDate()+6),xe.setHours(23,59,59,999),new Date(R.getFullYear(),R.getMonth(),1),new Date(R.getFullYear(),R.getMonth()+1,0).setHours(23,59,59,999);const Qe=Array.from(new Set(o.map(a=>a.dentistName).filter(a=>a&&a.trim().length>0))),Ee=[...o.filter(a=>{if(u!=="all"&&a.patientId!==parseInt(u)||z!=="all"&&a.dentistName!==z||H&&!a.diagnosis.toLowerCase().includes(H.toLowerCase()))return!1;const r=w(a.recordDate||a.createdAt);return!r||!P?!0:re(r)===P})].sort(Fe),ea=o.length,aa=new Set(o.map(a=>a.patientId||a.patientName)).size,ta=o.reduce((a,r)=>a+r.treatments.reduce((g,v)=>g+(v.cost||0),0),0),Ae=o.filter(a=>{const r=w(a.recordDate||a.createdAt);return r?re(r)===Ze:!1}).length,sa=o.filter(a=>{const r=w(a.recordDate||a.createdAt);return r?r>=G&&r<=xe:!1}).length,ra=o.reduce((a,r)=>{const g=w(r.recordDate||r.createdAt);return!g||g<G||g>xe?a:a+r.treatments.reduce((v,E)=>v+(E.cost||0),0)},0);return e.jsxs("div",{className:"page-stack",children:[e.jsx("style",{children:`
        .dr-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dr-card:hover {
          background: var(--bg-elevated);
          border-color: var(--border-bright);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
        }
        .dr-card.clickable {
          cursor: pointer;
        }
        .dr-card.clickable:focus-visible {
          outline: none;
          box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .dr-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 18px;
          border-bottom: 1px solid var(--border);
        }
        .dr-card-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .dr-card-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .dr-avatar {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Outfit", sans-serif;
          font-weight: 700;
          font-size: 13px;
          color: #fff;
          flex-shrink: 0;
          overflow: hidden;
        }
        .dr-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .dr-patient-name {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dr-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .dr-doctor-badge {
          display: inline-flex;
          align-items: center;
          height: 22px;
          padding: 0 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }
        .dr-card-body {
          display: grid;
          grid-template-columns: 1fr 1fr 1.3fr;
          gap: 20px;
          padding: 18px 18px 20px;
        }
        .dr-field-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .dr-field-value {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .dr-field-note {
          font-size: 13px;
          color: var(--text-secondary);
        }
        .dr-treatments {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .dr-treatment-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 8px 12px;
        }
        .dr-treatment-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .dr-treatment-meta {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .dr-treatment-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .dr-treatment-price {
          font-size: 13px;
          font-weight: 700;
          color: var(--accent);
          white-space: nowrap;
        }
        .dr-treatment-edit {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-glass);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .dr-treatment-edit:hover {
          color: var(--accent);
          border-color: rgba(0, 229, 204, 0.3);
          background: rgba(0, 229, 204, 0.08);
        }
        .dr-card-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .dr-action-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-glass);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .dr-action-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          border-color: var(--border-bright);
        }
        .dr-action-btn.danger:hover {
          background: rgba(244, 63, 94, 0.12);
          color: var(--red);
          border-color: rgba(244, 63, 94, 0.35);
        }
        .dr-info-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .dr-info-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .dr-info-value {
          font-size: 15px;
          color: var(--text-primary);
          font-weight: 600;
        }
        .dr-info-note {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .dr-total-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 8px;
          border-top: 1px solid var(--border);
        }
        .dr-total-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .dr-total-amount {
          font-size: 14px;
          font-weight: 800;
          color: var(--accent);
        }
        .dr-filter-row {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }
        .dr-filter-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .dr-filter-select {
          padding-left: 16px;
          padding-right: 14px;
        }
        .dr-view-dialog {
          overflow-y: auto;
          overflow-x: hidden;
          border-radius: 22px;
          border: 1px solid var(--border-bright);
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--bg-elevated) 72%, var(--bg-surface) 28%) 0%,
            color-mix(in srgb, var(--bg-surface) 92%, transparent) 100%
          );
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        }
        .dr-view-head {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--accent) 8%, var(--bg-elevated) 92%) 0%,
            color-mix(in srgb, var(--bg-surface) 96%, transparent) 100%
          );
        }
        .dr-view-head-main {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1 1 auto;
        }
        .dr-view-icon {
          width: 30px;
          height: 30px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--accent) 0%, #00b9ff 100%);
          color: #041a14;
          box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 28%, transparent);
          flex-shrink: 0;
        }
        .dr-view-title-wrap {
          min-width: 0;
        }
        .dr-view-title {
          font-family: "Outfit", sans-serif;
          font-size: 29px;
          font-weight: 700;
          line-height: 1.1;
          color: var(--text-primary);
        }
        .dr-view-subtitle {
          margin-top: 2px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .dr-view-close {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-glass);
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
          margin-left: auto;
        }
        .dr-view-close:hover {
          border-color: var(--border-bright);
          color: var(--text-primary);
          background: color-mix(in srgb, var(--bg-elevated) 85%, transparent);
        }
        .dr-view-body {
          padding: 12px 16px;
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }
        .dr-view-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .dr-view-panel {
          border: 1px solid var(--border);
          border-radius: 12px;
          background: color-mix(in srgb, var(--bg-base) 72%, var(--bg-surface) 28%);
          padding: 10px 12px;
        }
        .dr-view-panel.span-2 {
          grid-column: span 2;
        }
        .dr-view-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 6px;
        }
        .dr-view-label.teal {
          color: var(--accent);
        }
        .dr-view-label.violet {
          color: var(--violet);
        }
        .dr-view-label.blue {
          color: var(--blue);
        }
        .dr-view-label.amber {
          color: var(--amber);
        }
        .dr-view-label.rose {
          color: color-mix(in srgb, var(--red) 88%, #ff9fb0 12%);
        }
        .dr-view-label.muted {
          color: var(--text-secondary);
        }
        .dr-view-value {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.25;
        }
        .dr-view-note {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.45;
          white-space: pre-wrap;
        }
        .dr-view-note.empty {
          color: var(--text-muted);
        }
        .dr-view-treatment-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .dr-view-treatment-item {
          border: 1px solid var(--border);
          border-left: 3px solid var(--accent);
          border-radius: 10px;
          background: color-mix(in srgb, var(--bg-glass) 70%, transparent);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 10px;
        }
        .dr-view-treatment-left {
          min-width: 0;
        }
        .dr-view-treatment-name {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .dr-view-treatment-meta {
          margin-top: 3px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .dr-view-treatment-price {
          font-size: 17px;
          font-weight: 800;
          color: var(--accent);
          white-space: nowrap;
        }
        .dr-view-empty {
          padding: 12px 14px;
          border: 1px dashed var(--border);
          border-radius: 12px;
          color: var(--text-muted);
          font-size: 13px;
        }
        .dr-view-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .dr-view-total {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }
        .dr-view-total-label {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .dr-view-total-value {
          font-family: "Outfit", sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: var(--accent);
        }
        @media (max-width: 900px) {
          .dr-card-body {
            grid-template-columns: 1fr;
          }
          .dr-filter-row {
            grid-template-columns: 1fr;
          }
          .dr-view-grid {
            grid-template-columns: 1fr;
          }
          .dr-view-panel.span-2 {
            grid-column: span 1;
          }
          .dr-view-head,
          .dr-view-body {
            padding: 12px;
          }
          .dr-view-foot {
            flex-direction: column;
            align-items: stretch;
          }
          .dr-view-total {
            justify-content: space-between;
          }
        }
        @media (max-width: 640px) {
          .dr-card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .dr-card-right {
            width: 100%;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 8px;
          }
          .dr-card-actions {
            margin-left: auto;
          }
          .dr-meta {
            flex-wrap: wrap;
          }
          .dr-treatment-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .dr-treatment-right {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}),e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Dental Records"}),e.jsx("p",{className:"page-subtitle",children:"Manage patient dental treatment records"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(C,{onClick:()=>j(!0),className:"btn btn-primary",children:[e.jsx(ke,{className:"w-4 h-4 mr-2"}),"New Record"]})})]}),e.jsx("div",{className:"stats-grid",children:[{label:"Total Records",value:ea,meta:`+${sa} this week`,color:"teal",icon:e.jsx(U,{})},{label:"Patients",value:aa,meta:`+${Ae} today`,color:"green",icon:e.jsx(De,{})},{label:"Total Revenue",value:_(ta),meta:`+${_(ra)} this week`,color:"violet",icon:e.jsx(Ca,{})},{label:"Today's Records",value:Ae,meta:"as of today",color:"amber",icon:e.jsx($e,{})}].map(a=>e.jsxs("div",{className:`stat-card ${a.color}`,children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:a.label}),e.jsx("div",{className:"stat-icon",children:a.icon})]}),e.jsx("div",{className:`stat-value ${typeof a.value=="string"&&a.value.length>8?"sm":""}`,children:a.value}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:a.meta})})]},a.label))}),e.jsxs(Se,{className:"panel",children:[e.jsx(Pa,{className:"panel-head",children:e.jsx(Ra,{className:"panel-title",children:"Filter Records"})}),e.jsx(Ce,{className:"panel-body",children:e.jsx("div",{className:"form-panel",style:{padding:"16px"},children:e.jsxs("div",{className:"dr-filter-row",children:[e.jsxs("div",{className:"dr-filter-field",children:[e.jsx("label",{className:"form-label",htmlFor:"record-patient",children:"Patient"}),e.jsxs(K,{typeahead:!0,value:u,onValueChange:V,children:[e.jsx(X,{id:"record-patient",className:"dr-filter-select",children:e.jsx(q,{placeholder:"All Patients"})}),e.jsxs(J,{children:[e.jsx(k,{value:"all",children:"All Patients"}),Be.map(a=>e.jsx(k,{value:a.id.toString(),searchText:`${a.firstName} ${a.lastName} ${a.middleName??""} ${a.lastName} ${a.firstName} ${a.contactNo}`,children:Te(a.firstName,a.lastName,a.middleName)},a.id))]})]})]}),e.jsxs("div",{className:"dr-filter-field",children:[e.jsx("label",{className:"form-label",htmlFor:"record-dentist",children:"Dentist"}),e.jsxs(K,{typeahead:!0,value:z,onValueChange:ce,children:[e.jsx(X,{id:"record-dentist",className:"dr-filter-select",children:e.jsx(q,{placeholder:"All Dentists"})}),e.jsxs(J,{children:[e.jsx(k,{value:"all",children:"All Dentists"}),Qe.map(a=>e.jsx(k,{value:a,searchText:a,children:a},a))]})]})]}),e.jsxs("div",{className:"dr-filter-field",children:[e.jsx("label",{className:"form-label",htmlFor:"record-date",children:"Date"}),e.jsx(Ne,{id:"record-date",value:P,onChange:a=>Z(a)})]}),e.jsxs("div",{className:"dr-filter-field",children:[e.jsx("label",{className:"form-label",htmlFor:"record-diagnosis",children:"Diagnosis"}),e.jsx("input",{id:"record-diagnosis",value:H,onChange:a=>me(a.target.value),placeholder:"Search diagnosis..."})]})]})})})]}),e.jsxs("div",{className:"page-stack",children:[le&&e.jsx("div",{style:{padding:"10px 12px",background:"rgba(244,63,94,0.12)",color:"var(--red)",borderRadius:"8px",fontSize:"12px"},children:le}),ie?e.jsx(Se,{className:"panel",children:e.jsx(Ce,{className:"panel-body",children:e.jsxs("div",{className:"cell-center",style:{padding:"24px"},children:[e.jsx(U,{className:"w-12 h-12 mx-auto mb-3"}),e.jsx("p",{children:"Loading dental records..."})]})})}):Ee.length===0?e.jsx(Se,{className:"panel",children:e.jsx(Ce,{className:"panel-body",children:e.jsxs("div",{className:"cell-center",style:{padding:"24px"},children:[e.jsx(U,{className:"w-12 h-12 mx-auto mb-3"}),e.jsx("p",{children:"No dental records found"})]})})}):Ee.map(a=>{const r=Ye.get(a.patientId),g=ca({patientId:a.patientId,patientName:a.patientName,firstName:r?.firstName,middleName:r?.middleName,lastName:r?.lastName,photoUrl:r?.photoUrl}),v=$a(a.dentistName),E=a.treatments.reduce((x,he)=>x+(he.cost||0),0),L=w(a.recordDate||a.createdAt),te=w(a.createdAt||a.recordDate),ia=L?L.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):"Unknown date",la=te?te.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!0}):"";return e.jsxs("div",{className:"dr-card clickable",role:"button",tabIndex:0,onClick:()=>T(a),onKeyDown:x=>{x.key!=="Enter"&&x.key!==" "||x.target.closest("button")||(x.preventDefault(),T(a))},children:[e.jsxs("div",{className:"dr-card-header",children:[e.jsxs("div",{className:"dr-card-left",children:[e.jsx("div",{className:"dr-avatar",style:{background:g.gradient},children:g.photoUrl?e.jsx("img",{src:g.photoUrl,alt:a.patientName,className:"dr-avatar-img"}):g.initials}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"dr-patient-name",children:a.patientName}),e.jsxs("div",{className:"dr-meta",children:[e.jsx("span",{children:ia}),e.jsx("span",{children:"-"}),e.jsx("span",{children:la})]})]})]}),e.jsxs("div",{className:"dr-card-right",children:[e.jsx("span",{className:"dr-doctor-badge",style:{background:`${v}1f`,border:`1px solid ${v}40`,color:v},children:a.dentistName}),e.jsxs("div",{className:"dr-card-actions",children:[e.jsx("button",{className:"dr-action-btn",onClick:x=>{x.stopPropagation(),T(a)},"aria-label":"View record",title:"View",children:e.jsx(Ia,{className:"w-4 h-4"})}),e.jsx("button",{className:"dr-action-btn",onClick:x=>{x.stopPropagation(),_e(a)},"aria-label":"Edit record",title:"Edit",children:e.jsx(ze,{className:"w-4 h-4"})}),e.jsx("button",{className:"dr-action-btn danger",onClick:x=>{x.stopPropagation(),Xe(a)},"aria-label":"Delete record",title:"Delete",disabled:Y===a.id,children:e.jsx(He,{className:"w-4 h-4"})})]})]})]}),e.jsxs("div",{className:"dr-card-body",children:[e.jsxs("div",{children:[e.jsx("div",{className:"dr-field-label",children:"Diagnosis"}),e.jsx("div",{className:"dr-field-value",children:a.diagnosis})]}),e.jsxs("div",{children:[e.jsx("div",{className:"dr-field-label",children:"Notes"}),e.jsx("div",{className:"dr-field-note",children:a.notes?.trim()?a.notes:e.jsx("span",{style:{color:"var(--text-muted)"},children:"None"})})]}),e.jsxs("div",{children:[e.jsx("div",{className:"dr-field-label",children:"Treatments"}),a.treatments.length===0?e.jsx("div",{className:"dr-field-note",children:"No treatments"}):e.jsxs("div",{className:"dr-treatments",children:[a.treatments.map(x=>e.jsxs("div",{className:"dr-treatment-item",children:[e.jsxs("div",{children:[e.jsx("div",{className:"dr-treatment-name",children:x.procedure}),x.tooth&&e.jsxs("div",{className:"dr-treatment-meta",children:["Tooth: ",x.tooth]})]}),e.jsxs("div",{className:"dr-treatment-right",children:[e.jsx("div",{className:"dr-treatment-price",children:_(x.cost)}),e.jsx("button",{className:"dr-treatment-edit",onClick:he=>{he.stopPropagation(),Ge(x)},"aria-label":"Edit treatment",children:e.jsx(ze,{className:"w-3 h-3"})})]})]},x.id)),e.jsxs("div",{className:"dr-total-row",children:[e.jsx("span",{className:"dr-total-label",children:"Total"}),e.jsx("span",{className:"dr-total-amount",children:_(E)})]})]})]})]})]},a.id)})]}),e.jsx(ue,{open:!!Q,onOpenChange:()=>B(null),children:e.jsxs(ve,{className:"dialog-panel max-w-md max-h-[90vh] overflow-hidden",children:[e.jsx(fe,{className:"dialog-head",children:e.jsx(be,{children:"Edit Treatment"})}),e.jsx("div",{className:"panel-body",children:e.jsx("div",{className:"form-panel",children:e.jsxs("div",{className:"form-grid",children:[e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Procedure"}),e.jsx(A,{value:t,onChange:a=>s(a.target.value)})]}),e.jsxs("div",{className:"form-field",children:[e.jsxs(f,{className:"form-label",children:["Cost (","₱",")"]}),e.jsx(A,{type:"number",value:F,onChange:a=>pe(a.target.value),placeholder:"0.00"})]})]})})}),e.jsxs(je,{className:"dialog-foot",children:[e.jsx(C,{onClick:()=>B(null),className:"btn btn-ghost",children:"Cancel"}),e.jsx(C,{onClick:Je,disabled:d,className:"btn btn-primary",children:d?"Saving...":"Save"})]})]})}),e.jsx(ue,{open:!!h,onOpenChange:()=>T(null),children:e.jsx(ve,{className:"dialog-panel dr-view-dialog max-w-2xl overflow-hidden",children:h&&(()=>{const a=w(h.recordDate||h.createdAt),r=w(h.createdAt||h.recordDate),g=h.treatments.reduce((v,E)=>v+(E.cost||0),0);return e.jsxs(e.Fragment,{children:[e.jsxs(fe,{className:"dr-view-head",children:[e.jsxs("div",{className:"dr-view-head-main",children:[e.jsx("div",{className:"dr-view-icon",children:e.jsx(U,{className:"w-5 h-5"})}),e.jsxs("div",{className:"dr-view-title-wrap",children:[e.jsx(be,{className:"dr-view-title",children:"Dental Record"}),e.jsx("p",{className:"dr-view-subtitle",children:"Clinical visit summary"})]})]}),e.jsx("button",{type:"button",className:"dr-view-close",onClick:()=>T(null),"aria-label":"Close dialog",children:e.jsx(Ta,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"dr-view-body",children:e.jsxs("div",{className:"dr-view-grid",children:[e.jsxs("div",{className:"dr-view-panel",children:[e.jsxs("div",{className:"dr-view-label teal",children:[e.jsx(De,{className:"w-3.5 h-3.5"}),"Patient"]}),e.jsx("div",{className:"dr-view-value",children:h.patientName})]}),e.jsxs("div",{className:"dr-view-panel",children:[e.jsxs("div",{className:"dr-view-label violet",children:[e.jsx(De,{className:"w-3.5 h-3.5"}),"Dentist"]}),e.jsx("div",{className:"dr-view-value",children:h.dentistName})]}),e.jsxs("div",{className:"dr-view-panel",children:[e.jsxs("div",{className:"dr-view-label blue",children:[e.jsx($e,{className:"w-3.5 h-3.5"}),"Date"]}),e.jsx("div",{className:"dr-view-value",children:a?a.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):"-"})]}),e.jsxs("div",{className:"dr-view-panel",children:[e.jsxs("div",{className:"dr-view-label amber",children:[e.jsx(ka,{className:"w-3.5 h-3.5"}),"Time"]}),e.jsx("div",{className:"dr-view-value",children:r?r.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!0}):"-"})]}),e.jsxs("div",{className:"dr-view-panel span-2",children:[e.jsxs("div",{className:"dr-view-label rose",children:[e.jsx(U,{className:"w-3.5 h-3.5"}),"Diagnosis"]}),e.jsx("div",{className:"dr-view-value",children:h.diagnosis})]}),e.jsxs("div",{className:"dr-view-panel span-2",children:[e.jsxs("div",{className:"dr-view-label muted",children:[e.jsx(U,{className:"w-3.5 h-3.5"}),"Notes"]}),e.jsx("div",{className:`dr-view-note ${h.notes?.trim()?"":"empty"}`,children:h.notes?.trim()?h.notes:"No notes provided."})]}),e.jsxs("div",{className:"dr-view-panel span-2",children:[e.jsxs("div",{className:"dr-view-label teal",children:[e.jsx(ke,{className:"w-3.5 h-3.5"}),"Treatments"]}),h.treatments.length===0?e.jsx("div",{className:"dr-view-empty",children:"No treatments recorded."}):e.jsx("div",{className:"dr-view-treatment-list",children:h.treatments.map(v=>e.jsxs("div",{className:"dr-view-treatment-item",children:[e.jsxs("div",{className:"dr-view-treatment-left",children:[e.jsx("div",{className:"dr-view-treatment-name",children:v.procedure}),v.tooth&&e.jsxs("div",{className:"dr-view-treatment-meta",children:["Tooth: ",v.tooth]})]}),e.jsx("div",{className:"dr-view-treatment-price",children:_(v.cost)})]},v.id))})]})]})}),e.jsxs(je,{className:"dialog-foot dr-view-foot",children:[e.jsxs("div",{className:"dr-view-total",children:[e.jsx("span",{className:"dr-view-total-label",children:"Total"}),e.jsx("span",{className:"dr-view-total-value",children:_(g)})]}),e.jsx(C,{onClick:()=>T(null),className:"btn btn-ghost",children:"Close"})]})]})})()})}),e.jsx(ue,{open:!!c,onOpenChange:()=>y(null),children:e.jsxs(ve,{className:"dialog-panel max-w-2xl max-h-[90vh] overflow-hidden",children:[e.jsx(fe,{className:"dialog-head",children:e.jsx(be,{children:"Edit Dental Record"})}),c&&e.jsx("div",{className:"panel-body",children:e.jsx("div",{className:"form-panel",children:e.jsxs("div",{className:"form-grid",children:[e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Patient"}),e.jsx(A,{value:c.patientName,disabled:!0})]}),e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Dentist"}),e.jsxs(K,{typeahead:!0,value:m.dentistId,onValueChange:a=>D({...m,dentistId:a}),children:[e.jsx(X,{children:e.jsx(q,{placeholder:"Select dentist"})}),e.jsxs(J,{children:[!ye.some(r=>r.id.toString()===m.dentistId)&&m.dentistId?e.jsx(k,{value:m.dentistId,searchText:c.dentistName,children:c.dentistName}):null,ye.map(a=>e.jsx(k,{value:a.id.toString(),searchText:a.name,children:a.name},a.id))]})]})]}),e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Record Date"}),e.jsx(Ne,{value:m.recordDate,onChange:a=>D({...m,recordDate:a})})]}),e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Diagnosis"}),e.jsx(A,{value:m.diagnosis,onChange:a=>D({...m,diagnosis:a.target.value})})]}),e.jsxs("div",{className:"form-field",children:[e.jsx(f,{className:"form-label",children:"Notes"}),e.jsx(A,{value:m.notes,onChange:a=>D({...m,notes:a.target.value})})]})]})})}),e.jsxs(je,{className:"dialog-foot",children:[e.jsx(C,{onClick:()=>y(null),className:"btn btn-ghost",children:"Cancel"}),e.jsx(C,{onClick:Ke,disabled:ee,className:"btn btn-primary",children:ee?"Saving...":"Save Changes"})]})]})}),e.jsx(ma,{open:W!==null,onOpenChange:a=>!a&&we(null),children:e.jsxs(pa,{className:"dialog-panel",children:[e.jsxs(xa,{className:"dialog-head",children:[e.jsx(ha,{className:"panel-title",children:"Delete Dental Record"}),e.jsx(ga,{className:"panel-sub",children:"Delete this dental record? This cannot be undone."})]}),e.jsxs(ua,{className:"dialog-foot",children:[e.jsx(va,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(fa,{onClick:qe,className:"btn btn-danger",children:"Delete"})]})]})}),e.jsx(Aa,{open:oe,onClose:()=>{j(!1),b()}})]})}export{Ja as DentalRecordsPage};
