import{r as o,j as e}from"./vendor-B4Lmo-tP.js";import{a as ue,e as f,u as bt,k as ut,l as vt,c as yt,m as re,r as jt,P as me}from"./index-BCZ_PaPs.js";import{D as Xe,a as We,B as xe,I as Nt,A as wt,e as kt,f as Pt,g as Dt,h as Ct,i as At,j as zt,k as St}from"./alert-dialog-C7LcDuP1.js";import{C as Be,a as Ee,b as Fe,c as Me}from"./card-BNttwI5v.js";import{B as _t,T as Ut}from"./loading-states-8sqwPJAT.js";import{D as Tt}from"./date-picker-BPN4hNGm.js";import{o as Bt,U as Je,I as Et,X as Ft,p as ve,H as Mt,j as Re,d as Le,k as Ke,q as ge,r as he,T as pe,P as Ze,s as be,a as J,t as Ve,F as Rt,u as Lt,m as Qe,M as et,S as $t,v as It,w as Ot,x as qt}from"./icons-DCYerX4F.js";import"./ui-BG6isVGV.js";import"./dates-DgIbn_Pt.js";import"./radix-DkBJ0sSL.js";const Ht=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,Yt=2*1024*1024,Gt=new Set(["image/jpeg","image/png","image/webp"]);function Xt(d){return new Promise((n,a)=>{const s=new FileReader;s.onload=()=>{typeof s.result=="string"?n(s.result):a(new Error("Invalid file result"))},s.onerror=()=>a(s.error??new Error("Failed to read file")),s.readAsDataURL(d)})}function Wt({open:d,onClose:n,patient:a}){const{addPatient:s,updatePatient:h}=ue(),b=Ht(new Date),[l,g]=o.useState({firstName:"",middleName:"",lastName:"",birthdate:"",address:"",contactNo:"",medicalHistory:"",allergies:"",photoUrl:""}),[D,B]=o.useState(null),[u,A]=o.useState(!1),[E,k]=o.useState(null),[v,z]=o.useState(!1),F=o.useRef(null);o.useEffect(()=>{g(a?{firstName:a.firstName,middleName:a.middleName,lastName:a.lastName,birthdate:a.birthdate,address:a.address,contactNo:a.contactNo,medicalHistory:a.medicalHistory,allergies:a.allergies,photoUrl:a.photoUrl}:{firstName:"",middleName:"",lastName:"",birthdate:"",address:"",contactNo:"",medicalHistory:"",allergies:"",photoUrl:""}),k(null)},[a,d]);const M=()=>{u||v||F.current?.click()},S=async m=>{const _=m.target.files?.[0];if(m.target.value="",!!_){if(k(null),!Gt.has(_.type)){k("Only JPG, PNG, or WEBP images are allowed.");return}if(_.size>Yt){k("Image must be 2 MB or smaller.");return}z(!0);try{const L=await Xt(_);g($=>({...$,photoUrl:L}))}catch{k("Unable to process selected image.")}finally{z(!1)}}},P=()=>{u||v||(k(null),g(m=>({...m,photoUrl:""})))},y=async m=>{if(m.preventDefault(),B(null),!l.firstName.trim()||!l.lastName.trim()||!l.birthdate||!l.contactNo.trim()||!l.address.trim()){B("Please complete all required fields.");return}if(v){B("Please wait while image is processing.");return}A(!0);const _=a?await h(a.id,l):await s(l);if(A(!1),_){f.success(a?"Patient updated.":"Patient added."),n();return}B("Failed to save patient. Please try again.")},R=`${l.firstName[0]??""}${l.lastName[0]??""}`.toUpperCase().trim()||"PT";return e.jsx(Xe,{open:d,onOpenChange:n,children:e.jsxs(We,{className:"pd-add-dialog max-h-[90vh] p-0 overflow-hidden",children:[e.jsx("style",{children:`
          .pd-add-dialog {
            width: min(860px, 100%) !important;
            max-width: 100% !important;
            height: min(90dvh, calc(100dvh - 1.5rem)) !important;
            max-height: min(90dvh, calc(100dvh - 1.5rem)) !important;
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            border-radius: 24px !important;
            overflow: hidden !important;
            touch-action: pan-y;
            display: flex;
            flex-direction: column;
          }

          .pd-add-root {
            --pd-accent: var(--accent);
            --pd-accent-dim: var(--accent-dim);
            --pd-accent-glow: var(--accent-glow);
            --pd-surface: var(--bg-surface);
            --pd-elevated: var(--bg-elevated);
            --pd-base: var(--bg-base);
            --pd-border: var(--border);
            --pd-border-bright: var(--border-bright);
            --pd-text: var(--text-primary);
            --pd-text-secondary: var(--text-secondary);
            --pd-text-muted: var(--text-muted);
            --pd-red: var(--red);

            width: 100%;
            max-width: 100%;
            background: var(--pd-surface);
            border: 1px solid var(--pd-border);
            border-radius: 24px;
            overflow: hidden;
            overflow-x: hidden;
            color: var(--pd-text);
            font-family: "DM Sans", sans-serif;
            min-height: 0;
            height: 100%;
            display: flex;
            flex-direction: column;
            flex: 1;
          }

          .pd-add-header {
            padding: 28px 32px 24px;
            background: linear-gradient(
              135deg,
              var(--pd-elevated) 0%,
              var(--pd-surface) 100%
            );
            border-bottom: 1px solid var(--pd-border);
            display: flex;
            align-items: center;
            gap: 16px;
          }

          .pd-add-header-icon {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            background: linear-gradient(135deg, var(--pd-accent), var(--blue));
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 24px var(--pd-accent-glow);
            color: #ffffff;
            flex-shrink: 0;
          }

          .pd-add-header-text h2 {
            font-size: 20px;
            font-weight: 700;
            color: var(--pd-text);
            line-height: 1.2;
          }

          .pd-add-header-text p {
            font-size: 13px;
            color: var(--pd-text-secondary);
            margin-top: 2px;
          }

          .pd-add-form {
            display: flex;
            flex-direction: column;
            min-height: 0;
            overflow: hidden;
            flex: 1;
          }

          .pd-add-body {
            padding: 0 32px;
            min-height: 0;
            flex: 1;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
          }

          .pd-add-body::-webkit-scrollbar {
            width: 4px;
          }

          .pd-add-body::-webkit-scrollbar-track {
            background: transparent;
          }

          .pd-add-body::-webkit-scrollbar-thumb {
            background: var(--pd-border-bright);
            border-radius: 4px;
          }

          .pd-add-section {
            padding: 24px 0;
            border-bottom: 1px solid var(--pd-border);
          }

          .pd-add-section:last-child {
            border-bottom: none;
          }

          .pd-add-section-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--pd-accent);
            margin-bottom: 18px;
          }

          .pd-add-grid {
            display: grid;
            gap: 14px;
            margin-bottom: 14px;
          }

          .pd-add-grid:last-child {
            margin-bottom: 0;
          }

          .pd-add-grid-3 {
            grid-template-columns: 1fr 1fr 1fr;
          }

          .pd-add-grid-2 {
            grid-template-columns: 1fr 1fr;
          }

          .pd-add-grid-1 {
            grid-template-columns: 1fr;
          }

          .pd-add-label {
            display: block;
            font-size: 10px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--pd-text-muted);
            margin-bottom: 6px;
          }

          .pd-add-label .req {
            color: var(--pd-accent);
            margin-left: 2px;
          }

          .pd-add-input,
          .pd-add-textarea {
            width: 100%;
            background: var(--pd-base);
            border: 1px solid var(--pd-border);
            border-radius: 10px;
            color: var(--pd-text);
            font-family: inherit;
            font-size: 14px;
            transition: border-color 0.2s, box-shadow 0.2s;
            outline: none;
          }

          .pd-add-input {
            padding: 11px 14px;
            height: 44px;
          }

          .pd-add-textarea {
            padding: 12px 14px;
            resize: vertical;
            min-height: 90px;
            line-height: 1.5;
          }

          .pd-add-input::placeholder,
          .pd-add-textarea::placeholder {
            color: var(--pd-text-muted);
          }

          .pd-add-input:focus,
          .pd-add-textarea:focus {
            border-color: var(--pd-accent);
            box-shadow: 0 0 0 3px var(--pd-accent-dim);
          }

          .pd-add-date-picker .date-trigger {
            width: 100%;
            background: var(--pd-base);
            border: 1px solid var(--pd-border);
            border-radius: 10px;
            color: var(--pd-text);
            height: 44px;
            padding: 0 14px;
          }

          .pd-add-date-picker .date-trigger:hover {
            border-color: var(--pd-border-bright);
          }

          .pd-add-date-picker .date-trigger.open {
            border-color: var(--pd-accent);
            box-shadow: 0 0 0 3px var(--pd-accent-dim);
          }

          .pd-add-date-picker .date-label {
            color: var(--pd-text);
          }

          .pd-add-date-picker .date-icon,
          .pd-add-date-picker .date-caret {
            color: var(--pd-text-muted);
          }

          .pd-add-birthdate-col {
            max-width: 360px;
          }

          .pd-add-photo-wrap {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 12px;
            border-radius: 12px;
            border: 1px solid var(--pd-border);
            background: var(--pd-base);
            margin-bottom: 14px;
          }

          .pd-add-photo-preview {
            width: 62px;
            height: 62px;
            border-radius: 14px;
            border: 1px solid var(--pd-border-bright);
            background: linear-gradient(
              135deg,
              color-mix(in srgb, var(--pd-accent) 82%, #6d7cf6 18%),
              color-mix(in srgb, var(--pd-accent) 42%, #15263f 58%)
            );
            color: #ffffff;
            font-size: 20px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
          }

          .pd-add-photo-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }

          .pd-add-photo-meta {
            flex: 1;
            min-width: 0;
          }

          .pd-add-photo-title {
            font-size: 13px;
            font-weight: 700;
            color: var(--pd-text);
          }

          .pd-add-photo-sub {
            font-size: 11px;
            color: var(--pd-text-muted);
            margin-top: 2px;
          }

          .pd-add-photo-actions {
            display: flex;
            gap: 8px;
            margin-top: 10px;
            flex-wrap: wrap;
          }

          .pd-add-photo-btn {
            height: 32px;
            padding: 0 12px;
            border-radius: 9px;
            border: 1px solid var(--pd-border);
            background: var(--pd-elevated);
            color: var(--pd-text-secondary);
            font-size: 12px;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            transition: all 0.15s;
          }

          .pd-add-photo-btn:hover:not(:disabled) {
            border-color: var(--pd-border-bright);
            color: var(--pd-text);
          }

          .pd-add-photo-btn.remove {
            color: var(--pd-red);
            border-color: color-mix(in srgb, var(--pd-red) 35%, transparent);
            background: color-mix(in srgb, var(--pd-red) 10%, var(--pd-base));
          }

          .pd-add-photo-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .pd-add-photo-error {
            margin-top: 8px;
            font-size: 12px;
            color: var(--pd-red);
          }

          .pd-add-photo-ok {
            margin-top: 8px;
            font-size: 12px;
            color: var(--pd-accent);
          }

          .pd-add-hint {
            font-size: 11px;
            color: var(--pd-text-muted);
            margin-top: 5px;
            display: flex;
            align-items: center;
            gap: 6px;
          }

          .pd-add-error {
            margin: 18px 32px 0;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid rgba(248, 113, 113, 0.35);
            background: rgba(244, 63, 94, 0.12);
            color: var(--pd-red);
            font-size: 13px;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .pd-add-footer {
            padding: 20px 32px;
            border-top: 1px solid var(--pd-border);
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            background: var(--pd-base);
          }

          .pd-add-btn {
            height: 44px;
            padding: 0 24px;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 600;
            font-family: inherit;
            cursor: pointer;
            transition: all 0.2s;
            border: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }

          .pd-add-btn-cancel {
            background: transparent;
            color: var(--pd-text-secondary);
            border: 1px solid var(--pd-border);
          }

          .pd-add-btn-cancel:hover {
            background: var(--bg-glass);
            color: var(--pd-text);
          }

          .pd-add-btn-primary {
            background: var(--pd-accent);
            color: #041a14;
            box-shadow: 0 4px 20px var(--pd-accent-glow);
            min-width: 144px;
          }

          .pd-add-btn-primary:hover:not(:disabled) {
            box-shadow: 0 6px 28px var(--pd-accent-glow);
            filter: brightness(1.04);
            transform: translateY(-1px);
          }

          .pd-add-btn-primary:disabled,
          .pd-add-btn-cancel:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
          }

          @media (max-width: 760px) {
            .pd-add-dialog {
              width: 100% !important;
            }

            .pd-add-header,
            .pd-add-body,
            .pd-add-footer {
              padding-left: 20px;
              padding-right: 20px;
            }

            .pd-add-grid-3,
            .pd-add-grid-2 {
              grid-template-columns: 1fr;
            }

            .pd-add-photo-wrap {
              flex-direction: column;
              align-items: flex-start;
            }

            .pd-add-birthdate-col {
              max-width: none;
            }

            .pd-add-footer {
              flex-direction: column-reverse;
            }

            .pd-add-btn {
              width: 100%;
            }
          }
        `}),e.jsxs("div",{className:"pd-add-root",children:[e.jsxs("div",{className:"pd-add-header",children:[e.jsx("div",{className:"pd-add-header-icon",children:e.jsx(Bt,{className:"w-6 h-6"})}),e.jsxs("div",{className:"pd-add-header-text",children:[e.jsx("h2",{children:a?"Edit Patient":"Add New Patient"}),e.jsx("p",{children:a?"Update patient information":"Register a new patient to the system"})]})]}),e.jsxs("form",{noValidate:!0,onSubmit:y,className:"pd-add-form",children:[e.jsxs("div",{className:"pd-add-body",children:[e.jsxs("div",{className:"pd-add-section",children:[e.jsxs("div",{className:"pd-add-section-label",children:[e.jsx(Je,{className:"w-4 h-4"}),"Personal Information"]}),e.jsxs("div",{className:"pd-add-photo-wrap",children:[e.jsx("input",{ref:F,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:S,className:"hidden"}),e.jsx("div",{className:"pd-add-photo-preview",children:l.photoUrl?e.jsx("img",{src:l.photoUrl,alt:"Patient preview"}):R}),e.jsxs("div",{className:"pd-add-photo-meta",children:[e.jsx("div",{className:"pd-add-photo-title",children:"Patient Photo (Optional)"}),e.jsx("div",{className:"pd-add-photo-sub",children:"JPG, PNG, WEBP up to 2 MB"}),e.jsxs("div",{className:"pd-add-photo-actions",children:[e.jsxs("button",{type:"button",className:"pd-add-photo-btn",onClick:M,disabled:u||v,children:[e.jsx(Et,{className:"w-3.5 h-3.5"}),v?"Processing...":l.photoUrl?"Change Image":"Add Image"]}),l.photoUrl&&e.jsxs("button",{type:"button",className:"pd-add-photo-btn remove",onClick:P,disabled:u||v,children:[e.jsx(Ft,{className:"w-3.5 h-3.5"}),"Remove"]})]}),E&&e.jsx("div",{className:"pd-add-photo-error",children:E}),!E&&l.photoUrl&&!v&&e.jsxs("div",{className:"pd-add-photo-ok",children:["Image ready. Click ",a?"Update Patient":"Add Patient"," to save."]})]})]}),e.jsxs("div",{className:"pd-add-grid pd-add-grid-3",children:[e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"firstName",className:"pd-add-label",children:["First Name ",e.jsx("span",{className:"req",children:"*"})]}),e.jsx("input",{id:"firstName",className:"pd-add-input",placeholder:"e.g. Juan",value:l.firstName,onChange:m=>g({...l,firstName:m.target.value}),required:!0})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"middleName",className:"pd-add-label",children:"Middle Name"}),e.jsx("input",{id:"middleName",className:"pd-add-input",placeholder:"Optional",value:l.middleName,onChange:m=>g({...l,middleName:m.target.value})})]}),e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"lastName",className:"pd-add-label",children:["Last Name ",e.jsx("span",{className:"req",children:"*"})]}),e.jsx("input",{id:"lastName",className:"pd-add-input",placeholder:"e.g. dela Cruz",value:l.lastName,onChange:m=>g({...l,lastName:m.target.value}),required:!0})]})]}),e.jsx("div",{className:"pd-add-grid pd-add-grid-1",children:e.jsxs("div",{className:"pd-add-birthdate-col",children:[e.jsxs("label",{htmlFor:"birthdate",className:"pd-add-label",children:["Birthdate ",e.jsx("span",{className:"req",children:"*"})]}),e.jsx(Tt,{id:"birthdate",value:l.birthdate,onChange:m=>g({...l,birthdate:m}),max:b,className:"pd-add-date-picker",required:!0})]})})]}),e.jsxs("div",{className:"pd-add-section",children:[e.jsxs("div",{className:"pd-add-section-label",children:[e.jsx(ve,{className:"w-4 h-4"}),"Contact Information"]}),e.jsxs("div",{className:"pd-add-grid pd-add-grid-1",children:[e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"contactNo",className:"pd-add-label",children:["Contact Number ",e.jsx("span",{className:"req",children:"*"})]}),e.jsx("input",{id:"contactNo",className:"pd-add-input",placeholder:"09XXXXXXXXX",value:l.contactNo,onChange:m=>g({...l,contactNo:m.target.value}),required:!0})]}),e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"address",className:"pd-add-label",children:["Address ",e.jsx("span",{className:"req",children:"*"})]}),e.jsx("textarea",{id:"address",className:"pd-add-textarea",placeholder:"Street, Barangay, City, Province...",value:l.address,onChange:m=>g({...l,address:m.target.value}),rows:2,required:!0})]})]})]}),e.jsxs("div",{className:"pd-add-section",children:[e.jsxs("div",{className:"pd-add-section-label",children:[e.jsx(Mt,{className:"w-4 h-4"}),"Medical Information"]}),e.jsxs("div",{className:"pd-add-grid pd-add-grid-1",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"medicalHistory",className:"pd-add-label",children:"Medical History"}),e.jsx("textarea",{id:"medicalHistory",className:"pd-add-textarea",placeholder:"List any existing medical conditions, past surgeries, chronic illnesses...",value:l.medicalHistory,onChange:m=>g({...l,medicalHistory:m.target.value}),rows:3})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"allergies",className:"pd-add-label",children:"Allergies"}),e.jsx("textarea",{id:"allergies",className:"pd-add-textarea",placeholder:"List any known allergies to medications, food, or substances...",value:l.allergies,onChange:m=>g({...l,allergies:m.target.value}),rows:3}),e.jsxs("p",{className:"pd-add-hint",children:[e.jsx(Re,{className:"w-3 h-3"}),"Be specific and include reactions if known"]})]})]})]})]}),D&&e.jsxs("div",{className:"pd-add-error",children:[e.jsx(Re,{className:"w-4 h-4"}),D]}),e.jsxs("div",{className:"pd-add-footer",children:[e.jsx("button",{type:"button",className:"pd-add-btn pd-add-btn-cancel",onClick:n,disabled:u,children:"Cancel"}),e.jsx("button",{type:"submit",className:"pd-add-btn pd-add-btn-primary",disabled:u,children:e.jsx(_t,{loading:u,idleLabel:a?"Update Patient":"+ Add Patient",loadingLabel:"Saving..."})})]})]})]})]})})}const Jt=[{key:"medical-history",label:"Medical History",icon:It},{key:"progress-notes",label:"Progress Notes",icon:Ke},{key:"photos",label:"Photos",icon:ge},{key:"appointments",label:"Appointments",icon:Qe}],Kt={low:"Low",mild:"Mild",moderate:"Moderate"},Zt=1e3*60*60*24;function V(d){const n=d.trim();if(!n)return null;const a=new Date(n);return Number.isNaN(a.getTime())?null:a}function Z(d,n,a="-"){const s=V(d);return s?s.toLocaleDateString(void 0,n??{month:"long",day:"numeric",year:"numeric"}):a}function $e(d){return`₱${d.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`}function I(d,n){const a=new Date(`${d}T${n}`);if(!Number.isNaN(a.getTime()))return a;const s=new Date(`${d} ${n}`);return Number.isNaN(s.getTime())?V(d):s}function Ie(d,n){const a=I(d,n);return a?`${a.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})} - ${a.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:`${d||"-"} - ${n||"-"}`}function Vt(d){const n=V(d);if(!n)return null;const a=new Date;let s=a.getFullYear()-n.getFullYear();const h=a.getMonth()-n.getMonth();return(h<0||h===0&&a.getDate()<n.getDate())&&(s-=1),s>=0?s:null}function Qt(d,n){if(!d)return n?"Upcoming appointment":"No visits yet";const a=new Date,s=new Date(a.getFullYear(),a.getMonth(),a.getDate()),h=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=Math.floor((s.getTime()-h.getTime())/Zt);return b<=0?"Today":b===1?"1 day ago":`${b} days ago`}function ea(d,n,a){const s=`${d} ${n}`.toLowerCase();if(s.includes("moderate")||s.includes("severe"))return"moderate";if(s.includes("mild"))return"mild";if(s.includes("low")||s.includes("stable"))return"low";const h=["mild","low","moderate"];return h[a%h.length]}function Oe(d){switch(d){case"completed":return"pdp-status-completed";case"cancelled":return"pdp-status-cancelled";case"no-show":return"pdp-status-no-show";default:return"pdp-status-scheduled"}}function qe(d){switch(d){case"no-show":return"No Show";case"completed":return"Completed";case"cancelled":return"Cancelled";default:return"Scheduled"}}const He=2*1024*1024,Ye=new Set(["image/jpeg","image/png","image/webp"]);function Ge(d){return new Promise((n,a)=>{const s=new FileReader;s.onload=()=>{typeof s.result=="string"?n(s.result):a(new Error("Invalid file result"))},s.onerror=()=>a(s.error??new Error("Failed to read file")),s.readAsDataURL(d)})}const fe=d=>({id:d.id,patientId:d.patient_id,procedureLabel:d.procedure_label,caseDate:d.case_date,beforePhotoUrl:d.before_photo_url,afterPhotoUrl:d.after_photo_url??"",notes:d.notes??"",createdAt:d.created_at,updatedAt:d.updated_at??null}),de=()=>({procedureLabel:"",caseDate:new Date().toISOString().split("T")[0],notes:"",beforePhotoUrl:"",afterPhotoUrl:""});function ta({open:d,onClose:n,patient:a,onEdit:s,onDelete:h}){const[b,l]=o.useState("medical-history"),[g,D]=o.useState("clinical"),[B,u]=o.useState(!1),[A,E]=o.useState(!1),[k,v]=o.useState(null),z=o.useRef(null),[F,M]=o.useState([]),[S,P]=o.useState(!1),[y,R]=o.useState(!1),[m,_]=o.useState(null),[L,$]=o.useState(!1),[O,q]=o.useState(null),[j,C]=o.useState(de()),[i,x]=o.useState(null),[U,se]=o.useState(null),ye=o.useRef(null),je=o.useRef(null),{appointments:Ne,fetchAppointments:we}=bt(),{dentalRecords:ke,fetchDentalRecords:Pe}=ut(),{payments:De,fetchPayments:Ce}=vt(),{updatePatient:Ae}=ue(),{user:tt}=yt(),T=a?.id??-1,ze=o.useCallback(async()=>{if(T<0)return;P(!0),_(null);const{data:t,error:r}=await re.from("patient_before_after_photos").select("*").eq("patient_id",T).order("case_date",{ascending:!1}).order("id",{ascending:!1});if(r){const c=r.message.toLowerCase().includes("patient_before_after_photos")?"Before/After table is missing. Run database/sql/2026-02-26_patient_before_after_photos.sql first.":"Failed to load before/after photos.";_(c),P(!1);return}M((t??[]).map(fe)),P(!1)},[T]);o.useEffect(()=>{!d||T<0||(l("medical-history"),D("clinical"),v(null),$(!1),q(null),C(de()),x(null),we(),Pe(),Ce(),ze())},[d,T,we,Pe,Ce,ze]);const K=o.useMemo(()=>Ne.filter(t=>t.patientId===T),[Ne,T]),H=o.useMemo(()=>ke.filter(t=>t.patientId===T).sort((t,r)=>{const p=V(t.recordDate)?.getTime()??0;return(V(r.recordDate)?.getTime()??0)-p}),[ke,T]),ie=o.useMemo(()=>De.filter(t=>t.patientId===T),[De,T]),Se=o.useMemo(()=>ie.reduce((t,r)=>t+r.income+r.others-r.penalty,0),[ie]),oe=o.useMemo(()=>[...K].sort((t,r)=>{const p=I(t.appointmentDate,t.appointmentTime),c=I(r.appointmentDate,r.appointmentTime);return(p?.getTime()??0)-(c?.getTime()??0)}),[K]),{upcomingAppointments:Q,previousAppointments:Y}=o.useMemo(()=>{const t=new Date().getTime(),r=oe.filter(c=>(I(c.appointmentDate,c.appointmentTime)?.getTime()??0)>=t),p=oe.filter(c=>(I(c.appointmentDate,c.appointmentTime)?.getTime()??0)<t).sort((c,w)=>{const te=I(c.appointmentDate,c.appointmentTime);return(I(w.appointmentDate,w.appointmentTime)?.getTime()??0)-(te?.getTime()??0)});return{upcomingAppointments:r,previousAppointments:p}},[oe]),at=Y.length>0?I(Y[0].appointmentDate,Y[0].appointmentTime):null,rt=K.find(t=>t.dentistName)?.dentistName||H.find(t=>t.dentistName)?.dentistName||ie.find(t=>t.dentistName)?.dentistName||"Unassigned",_e=Vt(a?.birthdate??""),ne=a?`${a.lastName}, ${a.firstName}${a.middleName?` ${a.middleName}`:""}`:"",dt=a?`${a.firstName[0]??""}${a.lastName[0]??""}`.toUpperCase():"P",pt=H[0]?.recordDate??a?.createdAt??"",st=async()=>{if(!(!h||B||!a)){u(!0);try{await h(a.id)}finally{u(!1)}}},it=()=>{A||z.current?.click()},ot=async t=>{const r=t.target.files?.[0];if(t.target.value="",!(!r||!a)){if(v(null),!Ye.has(r.type)){const p="Only JPG, PNG, or WEBP images are allowed.";v(p),f.error(p);return}if(r.size>He){const p="Photo must be 2 MB or smaller.";v(p),f.error(p);return}E(!0);try{const p=await Ge(r);if(!await Ae(a.id,{photoUrl:p})){const w="Failed to save patient photo.";v(w),f.error(w,"Please try again.");return}f.success("Patient photo saved.")}catch{const p="Unable to process selected photo.";v(p),f.error(p,"Please try another image.")}finally{E(!1)}}},nt=async()=>{if(!(!a||!a.photoUrl||A)){v(null),E(!0);try{if(!await Ae(a.id,{photoUrl:""})){const r="Failed to remove patient photo.";v(r),f.error(r,"Please try again.");return}f.success("Patient photo removed.")}finally{E(!1)}}},ee=()=>{C(de()),x(null),q(null),$(!1)},lt=()=>{C(de()),x(null),q(null),$(!0)},ct=t=>{C({procedureLabel:t.procedureLabel,caseDate:t.caseDate,notes:t.notes,beforePhotoUrl:t.beforePhotoUrl,afterPhotoUrl:t.afterPhotoUrl}),x(null),q(t.id),$(!0)},Ue=t=>{if(!y){if(t==="before"){ye.current?.click();return}je.current?.click()}},Te=async(t,r)=>{const p=t.target.files?.[0];if(t.target.value="",!!p){if(x(null),!Ye.has(p.type)){const c="Only JPG, PNG, or WEBP images are allowed.";x(c),f.error(c);return}if(p.size>He){const c="Photo must be 2 MB or smaller.";x(c),f.error(c);return}try{const c=await Ge(p);C(r==="before"?w=>({...w,beforePhotoUrl:c}):w=>({...w,afterPhotoUrl:c}))}catch{const c="Unable to process selected photo.";x(c),f.error(c,"Please try another image.")}}},mt=async()=>{if(!a||y)return;const t=j.procedureLabel.trim(),r=j.notes.trim(),p=j.caseDate.trim(),c=j.beforePhotoUrl.trim(),w=j.afterPhotoUrl.trim();if(!t){const N="Procedure name is required.";x(N),f.error(N);return}if(!p){const N="Case date is required.";x(N),f.error(N);return}if(!c){const N="Before photo is required.";x(N),f.error(N);return}if(R(!0),x(null),O!==null){const{data:N,error:G}=await re.from("patient_before_after_photos").update({procedure_label:t,case_date:p,before_photo_url:c,after_photo_url:w||"",notes:r,updated_at:new Date().toISOString()}).eq("id",O).eq("patient_id",a.id).select("*").single();if(G||!N){const ae=G?.message?.toLowerCase().includes("patient_before_after_photos")?"Before/After table is missing. Run database/sql/2026-02-26_patient_before_after_photos.sql first.":"Failed to save before/after case.";x(ae),f.error(ae),R(!1);return}const X=fe(N);M(ae=>ae.map(W=>W.id===X.id?X:W).sort((W,ce)=>ce.caseDate===W.caseDate?ce.id-W.id:ce.caseDate.localeCompare(W.caseDate))),f.success("Before/after case updated."),R(!1),ee();return}const{data:te,error:le}=await re.from("patient_before_after_photos").insert({patient_id:a.id,procedure_label:t,case_date:p,before_photo_url:c,after_photo_url:w||"",notes:r,created_by:tt?.id??null}).select("*").single();if(le||!te){const N=le?.message?.toLowerCase().includes("patient_before_after_photos")?"Before/After table is missing. Run database/sql/2026-02-26_patient_before_after_photos.sql first.":"Failed to add before/after case.";x(N),f.error(N),R(!1);return}const gt=fe(te);M(N=>[gt,...N].sort((G,X)=>X.caseDate===G.caseDate?X.id-G.id:X.caseDate.localeCompare(G.caseDate))),f.success("Before/after case added."),R(!1),ee()},xt=async t=>{if(!a||U!==null)return;se(t);const{error:r}=await re.from("patient_before_after_photos").delete().eq("id",t).eq("patient_id",a.id);if(r){f.error("Failed to delete before/after case."),se(null);return}M(p=>p.filter(c=>c.id!==t)),f.success("Before/after case deleted."),O===t&&ee(),se(null)},ht=()=>{const t=document.body,r=document.documentElement,p={bodyOverflow:t.style.overflow,bodyPosition:t.style.position,bodyTop:t.style.top,bodyWidth:t.style.width,bodyPaddingRight:t.style.paddingRight,htmlOverflow:r.style.overflow,htmlPaddingRight:r.style.paddingRight,bodyDialogOpen:t.dataset.dialogOpen,htmlDialogOpen:r.dataset.dialogOpen},c=()=>{t.style.overflow=p.bodyOverflow,t.style.position=p.bodyPosition,t.style.top=p.bodyTop,t.style.width=p.bodyWidth,t.style.paddingRight=p.bodyPaddingRight,r.style.overflow=p.htmlOverflow,r.style.paddingRight=p.htmlPaddingRight,p.bodyDialogOpen!==void 0?t.dataset.dialogOpen=p.bodyDialogOpen:delete t.dataset.dialogOpen,p.htmlDialogOpen!==void 0?r.dataset.dialogOpen=p.htmlDialogOpen:delete r.dataset.dialogOpen,delete t.dataset.patientDetailsPrint,window.removeEventListener("afterprint",c)};t.dataset.patientDetailsPrint="true",delete t.dataset.dialogOpen,delete r.dataset.dialogOpen,t.style.overflow="",t.style.position="",t.style.top="",t.style.width="",t.style.paddingRight="",r.style.overflow="",r.style.paddingRight="",window.addEventListener("afterprint",c,{once:!0});const w=()=>{window.print(),window.setTimeout(c,1200)};typeof window.requestAnimationFrame=="function"?window.requestAnimationFrame(()=>{window.requestAnimationFrame(w)}):window.setTimeout(w,50)},ft=(()=>{if(!a)return null;if(b==="medical-history")return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"pdp-panel-head",children:[e.jsx("h3",{children:"Medical History"}),e.jsxs("p",{children:["Last Update: ",Z(pt)]})]}),e.jsxs("div",{className:"pdp-sub",children:[e.jsx("h4",{children:"Medical History"}),e.jsx("div",{className:"pdp-box",children:a.medicalHistory?a.medicalHistory:e.jsxs("div",{className:"pdp-empty",children:[e.jsx("div",{className:"pdp-empty-icon",children:e.jsx(Le,{className:"w-4 h-4"})}),e.jsx("span",{children:"No medical history provided."})]})})]}),e.jsxs("div",{className:"pdp-sub",children:[e.jsx("h4",{children:"Allergies"}),e.jsx("div",{className:"pdp-box",children:a.allergies?a.allergies:e.jsxs("div",{className:"pdp-empty",children:[e.jsx("div",{className:"pdp-empty-icon",children:e.jsx(Le,{className:"w-4 h-4"})}),e.jsx("span",{children:"No allergies recorded."})]})})]})]});if(b==="progress-notes")return H.length===0?e.jsx("div",{className:"pdp-box",children:e.jsxs("div",{className:"pdp-empty",children:[e.jsx("div",{className:"pdp-empty-icon",children:e.jsx(Ke,{className:"w-4 h-4"})}),e.jsx("span",{children:"No progress notes yet."})]})}):e.jsx("div",{className:"pdp-notes",children:H.map((t,r)=>{const p=ea(t.diagnosis,t.notes,r);return e.jsxs("div",{className:`pdp-note ${p}`,children:[e.jsxs("div",{className:"pdp-note-top",children:[e.jsxs("div",{className:"pdp-note-title",children:[e.jsx("h4",{children:t.diagnosis||"Progress Note"}),e.jsx("span",{className:`pdp-pill ${p}`,children:Kt[p]})]}),e.jsx("time",{children:Z(t.recordDate,{month:"short",day:"numeric",year:"numeric"})})]}),e.jsx("p",{children:t.notes||"No additional notes."}),t.treatments.length>0&&e.jsx("div",{className:"pdp-chips",children:t.treatments.map(c=>e.jsx("span",{className:"pdp-chip",children:c.procedure||"Treatment"},c.id))})]},t.id)})});if(b==="photos"){const t=!!a.photoUrl?.trim();return e.jsxs("div",{className:"pdp-photo-stack",children:[e.jsxs("div",{className:"pdp-photo-subtabs",children:[e.jsx("button",{type:"button",className:`pdp-photo-subtab${g==="clinical"?" active":""}`,onClick:()=>D("clinical"),children:"Clinical Photo"}),e.jsx("button",{type:"button",className:`pdp-photo-subtab${g==="before-after"?" active":""}`,onClick:()=>D("before-after"),children:"Before & After"})]}),g==="clinical"?e.jsxs(e.Fragment,{children:[e.jsx("input",{ref:z,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:ot,style:{display:"none"}}),t?e.jsx("div",{className:"pdp-photo-card",children:e.jsx("img",{src:a.photoUrl,alt:`${ne} clinical`,className:"pdp-photo-preview"})}):e.jsxs("div",{className:"pdp-photo-empty",children:[e.jsx("div",{className:"icon",children:e.jsx(ge,{className:"w-5 h-5"})}),e.jsx("h4",{children:"No photos uploaded"}),e.jsx("p",{children:"Clinical photos will appear here once uploaded."})]}),e.jsxs("div",{className:"pdp-photo-actions",children:[e.jsxs("button",{type:"button",className:"pdp-action accent",onClick:it,disabled:A,children:[e.jsx(he,{className:"w-4 h-4"}),A?"Saving...":t?"Replace Photo":"Upload Photo"]}),t&&e.jsxs("button",{type:"button",className:"pdp-action red",onClick:()=>{nt()},disabled:A,children:[e.jsx(pe,{className:"w-4 h-4"}),"Remove Photo"]})]}),e.jsx("p",{className:"pdp-photo-hint",children:"Accepted formats: JPG, PNG, WEBP - Max size: 2 MB"}),k&&e.jsx("div",{className:"pdp-photo-error",children:k})]}):e.jsxs("div",{className:"pdp-before-after-stack",children:[e.jsx("input",{ref:ye,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:r=>{Te(r,"before")},style:{display:"none"}}),e.jsx("input",{ref:je,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:r=>{Te(r,"after")},style:{display:"none"}}),e.jsxs("div",{className:"pdp-before-after-head",children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Before & After Cases"}),e.jsx("p",{children:"Track treatment progress with paired photos per procedure."})]}),e.jsxs("button",{type:"button",className:"pdp-action accent",onClick:lt,disabled:y,children:[e.jsx(Ze,{className:"w-4 h-4"}),"New Before/After Case"]})]}),L&&e.jsxs("div",{className:"pdp-before-after-form",children:[e.jsxs("div",{className:"pdp-before-after-form-grid",children:[e.jsxs("label",{className:"pdp-before-after-field",children:[e.jsx("span",{children:"Procedure"}),e.jsx("input",{className:"pdp-before-after-input",value:j.procedureLabel,onChange:r=>C(p=>({...p,procedureLabel:r.target.value})),placeholder:"e.g. Extraction",maxLength:100})]}),e.jsxs("label",{className:"pdp-before-after-field",children:[e.jsx("span",{children:"Case Date"}),e.jsx("input",{className:"pdp-before-after-input",type:"date",value:j.caseDate,onChange:r=>C(p=>({...p,caseDate:r.target.value}))})]}),e.jsxs("label",{className:"pdp-before-after-field full",children:[e.jsx("span",{children:"Notes (optional)"}),e.jsx("textarea",{className:"pdp-before-after-input pdp-before-after-textarea",value:j.notes,onChange:r=>C(p=>({...p,notes:r.target.value})),rows:2,placeholder:"Short case note",maxLength:500})]})]}),e.jsxs("div",{className:"pdp-before-after-upload-grid",children:[e.jsxs("div",{className:"pdp-before-after-upload-card",children:[e.jsx("p",{className:"pdp-before-after-upload-title",children:"Before Photo"}),j.beforePhotoUrl?e.jsx("img",{src:j.beforePhotoUrl,alt:"Before preview",className:"pdp-before-after-upload-preview"}):e.jsx("div",{className:"pdp-before-after-upload-placeholder",children:"No before photo selected"}),e.jsxs("div",{className:"pdp-photo-actions",children:[e.jsxs("button",{type:"button",className:"pdp-action accent",onClick:()=>Ue("before"),disabled:y,children:[e.jsx(he,{className:"w-4 h-4"}),j.beforePhotoUrl?"Replace":"Upload"]}),j.beforePhotoUrl&&e.jsx("button",{type:"button",className:"pdp-action",onClick:()=>C(r=>({...r,beforePhotoUrl:""})),disabled:y,children:"Clear"})]})]}),e.jsxs("div",{className:"pdp-before-after-upload-card",children:[e.jsx("p",{className:"pdp-before-after-upload-title",children:"After Photo (optional)"}),j.afterPhotoUrl?e.jsx("img",{src:j.afterPhotoUrl,alt:"After preview",className:"pdp-before-after-upload-preview"}):e.jsx("div",{className:"pdp-before-after-upload-placeholder",children:"Add after photo later if needed"}),e.jsxs("div",{className:"pdp-photo-actions",children:[e.jsxs("button",{type:"button",className:"pdp-action accent",onClick:()=>Ue("after"),disabled:y,children:[e.jsx(he,{className:"w-4 h-4"}),j.afterPhotoUrl?"Replace":"Upload"]}),j.afterPhotoUrl&&e.jsx("button",{type:"button",className:"pdp-action",onClick:()=>C(r=>({...r,afterPhotoUrl:""})),disabled:y,children:"Clear"})]})]})]}),e.jsxs("div",{className:"pdp-before-after-form-actions",children:[e.jsx("button",{type:"button",className:"pdp-action",onClick:ee,disabled:y,children:"Cancel"}),e.jsx("button",{type:"button",className:"pdp-action accent",onClick:()=>{mt()},disabled:y,children:y?"Saving...":O!==null?"Save Changes":"Save Case"})]}),i&&e.jsx("div",{className:"pdp-photo-error",children:i})]}),S?e.jsx("div",{className:"pdp-box",children:"Loading before/after cases..."}):m?e.jsx("div",{className:"pdp-photo-error",children:m}):F.length===0?e.jsxs("div",{className:"pdp-photo-empty",children:[e.jsx("div",{className:"icon",children:e.jsx(ge,{className:"w-5 h-5"})}),e.jsx("h4",{children:"No before/after cases yet"}),e.jsx("p",{children:"Create a case to track treatment progress clearly."})]}):e.jsx("div",{className:"pdp-before-after-list",children:F.map(r=>{const p=!!r.afterPhotoUrl.trim();return e.jsxs("div",{className:"pdp-before-after-case",children:[e.jsxs("div",{className:"pdp-before-after-case-head",children:[e.jsxs("div",{children:[e.jsx("h5",{children:r.procedureLabel}),e.jsx("p",{children:Z(r.caseDate)})]}),e.jsx("span",{className:`pdp-before-after-status${p?" complete":" pending"}`,children:p?"Complete":"Waiting for After"})]}),e.jsxs("div",{className:"pdp-before-after-pair",children:[e.jsxs("div",{className:"pdp-before-after-panel",children:[e.jsx("label",{children:"Before"}),e.jsx("img",{src:r.beforePhotoUrl,alt:`${r.procedureLabel} before`,className:"pdp-before-after-image"})]}),e.jsxs("div",{className:"pdp-before-after-panel",children:[e.jsx("label",{children:"After"}),p?e.jsx("img",{src:r.afterPhotoUrl,alt:`${r.procedureLabel} after`,className:"pdp-before-after-image"}):e.jsx("div",{className:"pdp-before-after-placeholder",children:"After photo not uploaded yet"})]})]}),r.notes&&e.jsx("p",{className:"pdp-before-after-note",children:r.notes}),e.jsxs("div",{className:"pdp-before-after-actions",children:[e.jsxs("button",{type:"button",className:"pdp-action violet",onClick:()=>ct(r),disabled:y,children:[e.jsx(be,{className:"w-4 h-4"}),"Edit"]}),e.jsxs("button",{type:"button",className:"pdp-action red",onClick:()=>{xt(r.id)},disabled:U===r.id,children:[e.jsx(pe,{className:"w-4 h-4"}),U===r.id?"Deleting...":"Delete"]})]})]},r.id)})})]})]})}return e.jsxs("div",{className:"pdp-appt-sections",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"pdp-appt-head",children:[e.jsx("h4",{children:"Upcoming"}),e.jsx("span",{children:Q.length})]}),Q.length===0?e.jsx("div",{className:"pdp-box",children:e.jsxs("div",{className:"pdp-empty",children:[e.jsx("div",{className:"pdp-empty-icon",children:e.jsx(J,{className:"w-4 h-4"})}),e.jsx("span",{children:"No upcoming appointments."})]})}):e.jsx("div",{className:"pdp-appts",children:Q.map(t=>e.jsxs("div",{className:"pdp-appt upcoming",children:[e.jsxs("div",{className:"pdp-appt-left",children:[e.jsx("div",{className:"pdp-appt-icon",children:e.jsx(J,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("h5",{children:t.purpose||"General appointment"}),e.jsx("p",{children:Ie(t.appointmentDate,t.appointmentTime)})]})]}),e.jsx("span",{className:`pdp-status ${Oe(t.status)}`,children:qe(t.status)})]},`up-${t.id}`))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"pdp-appt-head muted",children:[e.jsx("h4",{children:"Previous"}),e.jsx("span",{children:Y.length})]}),Y.length===0?e.jsx("div",{className:"pdp-box",children:e.jsxs("div",{className:"pdp-empty",children:[e.jsx("div",{className:"pdp-empty-icon",children:e.jsx(J,{className:"w-4 h-4"})}),e.jsx("span",{children:"No previous appointments."})]})}):e.jsx("div",{className:"pdp-appts",children:Y.map(t=>e.jsxs("div",{className:"pdp-appt",children:[e.jsxs("div",{className:"pdp-appt-left",children:[e.jsx("div",{className:"pdp-appt-icon",children:e.jsx(J,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("h5",{children:t.purpose||"General appointment"}),e.jsx("p",{children:Ie(t.appointmentDate,t.appointmentTime)})]})]}),e.jsx("span",{className:`pdp-status plain ${Oe(t.status)}`,children:qe(t.status)})]},`prev-${t.id}`))})]})]})})();return a?e.jsx(Xe,{open:d,onOpenChange:t=>{t||n()},children:e.jsxs(We,{className:"dialog-panel pdp-dialog max-w-[1220px] w-[96vw] max-h-[94vh] overflow-y-auto p-0",children:[e.jsx("style",{children:`
          .pdp-dialog{overflow-y:auto !important;overflow-x:hidden !important;-webkit-overflow-scrolling:touch;touch-action:pan-y}
          .pdp-root{--pdp-surface:var(--dialog-surface,var(--bg-surface));--pdp-elevated:var(--dialog-elevated,var(--bg-elevated));--pdp-base:var(--dialog-base,var(--bg-base));--pdp-border:var(--dialog-border,var(--border));--pdp-border-bright:var(--dialog-border-bright,var(--border-bright));--pdp-text:var(--dialog-text,var(--text-primary));--pdp-secondary:var(--dialog-secondary,var(--text-secondary));--pdp-muted:var(--dialog-muted,var(--text-muted));--pdp-accent:var(--dialog-accent,var(--accent));--pdp-blue:var(--blue);--pdp-red:var(--red);--pdp-violet:var(--violet);--pdp-green:var(--green);--pdp-amber:var(--amber);background:var(--pdp-base);border-radius:24px;color:var(--pdp-text)}
          .pdp-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:24px}
          .pdp-head-left{display:flex;align-items:center;gap:14px}
          .pdp-head-icon{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--pdp-accent),var(--pdp-blue));color:#03140f}
          .pdp-head h1{font-size:22px;font-weight:800;line-height:1.1;letter-spacing:-.02em}
          .pdp-head p{font-size:13px;color:var(--pdp-muted);margin-top:2px}
          .pdp-back-btn{height:44px;border-radius:12px;border:1px solid var(--pdp-border);background:var(--pdp-elevated);padding:0 14px;color:var(--pdp-secondary);font-size:14px;font-weight:700;display:inline-flex;align-items:center;gap:7px}
          .pdp-back-btn:hover{border-color:var(--pdp-border-bright);color:var(--pdp-text)}
          .pdp-shell{margin:0 24px 24px;background:var(--pdp-surface);border:1px solid var(--pdp-border);border-radius:20px;overflow:hidden}
          .pdp-hero{padding:24px 28px;border-bottom:1px solid var(--pdp-border);display:flex;justify-content:space-between;gap:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--pdp-accent) 7%,transparent),var(--pdp-surface) 45%,color-mix(in srgb,var(--pdp-violet) 6%,transparent))}
          .pdp-hero-main{display:flex;align-items:center;gap:18px;min-width:0;flex:1}
          .pdp-avatar-wrap{position:relative;flex-shrink:0}
          .pdp-avatar{width:84px;height:84px;border-radius:20px;background:linear-gradient(135deg,var(--pdp-accent),color-mix(in srgb,var(--pdp-accent) 52%,#000 48%));display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;color:#03140f}
          .pdp-avatar-image{width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block}
          .pdp-dot{position:absolute;right:4px;bottom:4px;width:14px;height:14px;border-radius:50%;border:2px solid var(--pdp-surface);background:var(--pdp-accent)}
          .pdp-name{font-size:34px;font-weight:800;line-height:1.05;letter-spacing:-.03em;word-break:break-word}
          .pdp-meta{margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;color:var(--pdp-secondary)}
          .pdp-meta-dot{width:4px;height:4px;border-radius:50%;background:var(--pdp-border-bright)}
          .pdp-tags{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}
          .pdp-tag{height:30px;border-radius:999px;padding:0 12px;display:inline-flex;align-items:center;font-size:12px;font-weight:700;border:1px solid color-mix(in srgb,var(--pdp-accent) 34%,transparent);background:color-mix(in srgb,var(--pdp-accent) 13%,transparent);color:var(--pdp-accent)}
          .pdp-tag.alt{border-color:color-mix(in srgb,var(--pdp-violet) 34%,transparent);background:color-mix(in srgb,var(--pdp-violet) 12%,transparent);color:color-mix(in srgb,var(--pdp-violet) 72%,white 28%)}
          .pdp-actions{display:flex;gap:9px;flex-wrap:wrap;align-items:flex-start}
          .pdp-action{height:42px;border-radius:12px;padding:0 14px;display:inline-flex;align-items:center;gap:7px;font-size:14px;font-weight:700;border:1px solid var(--pdp-border);background:var(--pdp-base);color:var(--pdp-secondary)}
          .pdp-action:hover{border-color:var(--pdp-border-bright);color:var(--pdp-text)}
          .pdp-action.red{border-color:color-mix(in srgb,var(--pdp-red) 38%,transparent);background:color-mix(in srgb,var(--pdp-red) 13%,transparent);color:color-mix(in srgb,var(--pdp-red) 80%,white 20%)}
          .pdp-action.violet{border-color:color-mix(in srgb,var(--pdp-violet) 38%,transparent);background:color-mix(in srgb,var(--pdp-violet) 12%,transparent);color:color-mix(in srgb,var(--pdp-violet) 80%,white 20%)}
          .pdp-action.accent{border-color:color-mix(in srgb,var(--pdp-accent) 38%,transparent);background:color-mix(in srgb,var(--pdp-accent) 12%,transparent);color:var(--pdp-accent)}
          .pdp-action:disabled{opacity:.6;cursor:not-allowed}
          .pdp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-bottom:1px solid var(--pdp-border)}
          .pdp-stat{padding:18px 24px;border-right:1px solid var(--pdp-border)}
          .pdp-stat:last-child{border-right:none}
          .pdp-stat label{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--pdp-muted);font-weight:700;display:block;margin-bottom:6px}
          .pdp-stat strong{font-size:32px;line-height:1;font-weight:800;letter-spacing:-.03em}
          .pdp-stat strong.accent{color:var(--pdp-accent)}
          .pdp-summary{padding:22px 28px;border-bottom:1px solid var(--pdp-border)}
          .pdp-summary-title{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--pdp-muted);font-weight:700;margin-bottom:16px}
          .pdp-summary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 22px}
          .pdp-summary-item{display:flex;gap:10px;align-items:flex-start}
          .pdp-summary-icon{width:32px;height:32px;border-radius:10px;border:1px solid var(--pdp-border);display:flex;align-items:center;justify-content:center;color:color-mix(in srgb,var(--pdp-blue) 46%,var(--pdp-secondary) 54%)}
          .pdp-summary-item label{font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:var(--pdp-muted);font-weight:700;display:block;margin-bottom:3px}
          .pdp-summary-item p{font-size:15px;color:var(--pdp-text);font-weight:700;word-break:break-word}
          .pdp-summary-item p.muted{color:var(--pdp-secondary)}
          .pdp-spent{margin-top:18px;height:56px;border-radius:12px;border:1px solid color-mix(in srgb,var(--pdp-accent) 30%,transparent);background:color-mix(in srgb,var(--pdp-accent) 9%,transparent);display:flex;align-items:center;justify-content:space-between;padding:0 16px}
          .pdp-spent label{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:color-mix(in srgb,var(--pdp-accent) 58%,var(--pdp-text) 42%);font-weight:700}
          .pdp-spent strong{font-size:30px;font-weight:800;letter-spacing:-.03em;color:var(--pdp-accent)}
          .pdp-tabs{display:flex;gap:4px;padding:0 18px;border-bottom:1px solid var(--pdp-border);overflow-x:auto;background:color-mix(in srgb,var(--pdp-base) 90%,var(--pdp-surface) 10%)}
          .pdp-tab{height:52px;border:none;background:transparent;border-bottom:2px solid transparent;padding:0 12px;font-size:14px;font-weight:600;color:var(--pdp-muted);display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
          .pdp-tab:hover{color:var(--pdp-secondary)}
          .pdp-tab.active{color:var(--pdp-accent);border-bottom-color:var(--pdp-accent)}
          .pdp-content{padding:22px 28px 28px}
          .pdp-panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
          .pdp-panel-head h3{font-size:20px;font-weight:700}
          .pdp-panel-head p{font-size:13px;color:var(--pdp-muted)}
          .pdp-sub{margin-bottom:16px}
          .pdp-sub h4{font-size:15px;color:var(--pdp-secondary);margin-bottom:8px}
          .pdp-box{min-height:74px;border-radius:12px;border:1px solid var(--pdp-border);background:var(--pdp-base);padding:14px 16px;font-size:14px;color:var(--pdp-secondary);line-height:1.6}
          .pdp-empty{display:flex;align-items:center;gap:10px}
          .pdp-empty-icon{width:34px;height:34px;border-radius:10px;border:1px solid var(--pdp-border);display:flex;align-items:center;justify-content:center;color:var(--pdp-muted);flex-shrink:0}
          .pdp-notes{display:flex;flex-direction:column;gap:10px}
          .pdp-note{border-radius:12px;border:1px solid var(--pdp-border);border-left:3px solid transparent;background:var(--pdp-base);padding:14px 16px}
          .pdp-note.low{border-left-color:var(--pdp-green)}
          .pdp-note.mild{border-left-color:var(--pdp-amber)}
          .pdp-note.moderate{border-left-color:var(--pdp-red)}
          .pdp-note-top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
          .pdp-note-title{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
          .pdp-note h4{font-size:16px;font-weight:700}
          .pdp-note time{font-size:13px;color:var(--pdp-muted)}
          .pdp-pill{height:24px;border-radius:999px;padding:0 9px;display:inline-flex;align-items:center;font-size:11px;font-weight:700;letter-spacing:.04em;border:1px solid var(--pdp-border)}
          .pdp-pill.low{color:var(--pdp-green);border-color:color-mix(in srgb,var(--pdp-green) 34%,transparent);background:color-mix(in srgb,var(--pdp-green) 13%,transparent)}
          .pdp-pill.mild{color:var(--pdp-amber);border-color:color-mix(in srgb,var(--pdp-amber) 34%,transparent);background:color-mix(in srgb,var(--pdp-amber) 13%,transparent)}
          .pdp-pill.moderate{color:var(--pdp-red);border-color:color-mix(in srgb,var(--pdp-red) 34%,transparent);background:color-mix(in srgb,var(--pdp-red) 13%,transparent)}
          .pdp-note p{margin-top:8px;color:var(--pdp-secondary);font-size:14px;line-height:1.6}
          .pdp-chips{margin-top:10px;display:flex;gap:7px;flex-wrap:wrap}
          .pdp-chip{height:26px;border-radius:999px;padding:0 10px;border:1px solid var(--pdp-border);background:color-mix(in srgb,var(--pdp-blue) 10%,transparent);color:color-mix(in srgb,var(--pdp-blue) 60%,var(--pdp-text) 40%);font-size:12px;font-weight:600;display:inline-flex;align-items:center}
          .pdp-photo-stack{display:flex;flex-direction:column;gap:12px}
          .pdp-photo-card{border-radius:14px;border:1px solid var(--pdp-border);background:var(--pdp-base);padding:8px}
          .pdp-photo-preview{width:100%;max-height:360px;object-fit:contain;border-radius:10px;background:var(--pdp-surface);display:block}
          .pdp-photo-empty{min-height:260px;border-radius:14px;border:1px dashed var(--pdp-border);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px}
          .pdp-photo-empty .icon{width:58px;height:58px;border-radius:16px;border:1px solid var(--pdp-border);display:flex;align-items:center;justify-content:center;color:var(--pdp-muted);margin-bottom:12px}
          .pdp-photo-empty h4{font-size:18px;font-weight:700;color:var(--pdp-secondary)}
          .pdp-photo-empty p{font-size:13px;color:var(--pdp-muted);margin-top:4px}
          .pdp-photo-actions{display:flex;gap:10px;flex-wrap:wrap}
          .pdp-photo-hint{font-size:12px;color:var(--pdp-muted)}
          .pdp-photo-error{padding:10px 12px;border-radius:10px;border:1px solid color-mix(in srgb,var(--pdp-red) 30%,transparent);background:color-mix(in srgb,var(--pdp-red) 12%,transparent);color:var(--pdp-red);font-size:12px;font-weight:600}
          .pdp-photo-subtabs{display:flex;gap:8px;flex-wrap:wrap}
          .pdp-photo-subtab{height:34px;border-radius:999px;border:1px solid var(--pdp-border);background:var(--pdp-base);padding:0 14px;font-size:12px;font-weight:700;color:var(--pdp-secondary)}
          .pdp-photo-subtab.active{border-color:color-mix(in srgb,var(--pdp-accent) 40%,transparent);background:color-mix(in srgb,var(--pdp-accent) 14%,transparent);color:var(--pdp-accent)}
          .pdp-before-after-stack{display:flex;flex-direction:column;gap:12px}
          .pdp-before-after-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
          .pdp-before-after-head h4{font-size:18px;font-weight:700}
          .pdp-before-after-head p{font-size:13px;color:var(--pdp-muted);margin-top:3px}
          .pdp-before-after-form{border:1px solid var(--pdp-border);border-radius:14px;background:var(--pdp-base);padding:14px;display:flex;flex-direction:column;gap:12px}
          .pdp-before-after-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
          .pdp-before-after-field{display:flex;flex-direction:column;gap:6px}
          .pdp-before-after-field.full{grid-column:1 / -1}
          .pdp-before-after-field span{font-size:12px;font-weight:700;color:var(--pdp-secondary)}
          .pdp-before-after-input{height:42px;border-radius:10px;border:1px solid var(--pdp-border);background:var(--pdp-surface);padding:0 12px;color:var(--pdp-text);font-size:14px}
          .pdp-before-after-input::placeholder{color:var(--pdp-muted)}
          .pdp-before-after-textarea{height:auto;min-height:76px;padding:10px 12px;resize:vertical}
          .pdp-before-after-upload-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
          .pdp-before-after-upload-card{border:1px solid var(--pdp-border);border-radius:12px;background:var(--pdp-surface);padding:10px;display:flex;flex-direction:column;gap:9px}
          .pdp-before-after-upload-title{font-size:12px;font-weight:700;color:var(--pdp-secondary)}
          .pdp-before-after-upload-preview{width:100%;height:180px;object-fit:cover;border-radius:10px;border:1px solid var(--pdp-border)}
          .pdp-before-after-upload-placeholder{height:180px;border-radius:10px;border:1px dashed var(--pdp-border);display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;color:var(--pdp-muted);font-size:13px}
          .pdp-before-after-form-actions{display:flex;justify-content:flex-end;gap:8px}
          .pdp-before-after-list{display:flex;flex-direction:column;gap:10px}
          .pdp-before-after-case{border:1px solid var(--pdp-border);border-radius:14px;background:var(--pdp-base);padding:12px;display:flex;flex-direction:column;gap:10px}
          .pdp-before-after-case-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap}
          .pdp-before-after-case-head h5{font-size:16px;font-weight:700}
          .pdp-before-after-case-head p{font-size:12px;color:var(--pdp-muted);margin-top:2px}
          .pdp-before-after-status{height:28px;border-radius:999px;padding:0 10px;border:1px solid var(--pdp-border);display:inline-flex;align-items:center;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
          .pdp-before-after-status.complete{color:var(--pdp-green);border-color:color-mix(in srgb,var(--pdp-green) 32%,transparent);background:color-mix(in srgb,var(--pdp-green) 12%,transparent)}
          .pdp-before-after-status.pending{color:var(--pdp-amber);border-color:color-mix(in srgb,var(--pdp-amber) 32%,transparent);background:color-mix(in srgb,var(--pdp-amber) 12%,transparent)}
          .pdp-before-after-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
          .pdp-before-after-panel{display:flex;flex-direction:column;gap:6px}
          .pdp-before-after-panel label{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--pdp-muted)}
          .pdp-before-after-image{width:100%;height:220px;object-fit:cover;border-radius:10px;border:1px solid var(--pdp-border);background:var(--pdp-surface)}
          .pdp-before-after-placeholder{height:220px;border-radius:10px;border:1px dashed var(--pdp-border);display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;color:var(--pdp-muted);font-size:13px}
          .pdp-before-after-note{font-size:13px;color:var(--pdp-secondary);line-height:1.5}
          .pdp-before-after-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
          @media (max-width:900px){
            .pdp-before-after-form-grid,
            .pdp-before-after-upload-grid,
            .pdp-before-after-pair{grid-template-columns:1fr}
          }
          @media (max-width:760px){
            .pdp-photo-subtabs{gap:6px}
            .pdp-photo-subtab{height:32px;padding:0 12px}
            .pdp-before-after-form-actions,
            .pdp-before-after-actions{justify-content:flex-start}
          }
          .pdp-appt-sections{display:flex;flex-direction:column;gap:22px}
          .pdp-appt-head{display:flex;gap:8px;align-items:center;margin-bottom:10px}
          .pdp-appt-head h4{font-size:18px;font-weight:700}
          .pdp-appt-head span{min-width:24px;height:24px;border-radius:999px;padding:0 7px;border:1px solid color-mix(in srgb,var(--pdp-accent) 34%,transparent);background:color-mix(in srgb,var(--pdp-accent) 12%,transparent);color:var(--pdp-accent);font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
          .pdp-appt-head.muted span{border-color:var(--pdp-border);background:color-mix(in srgb,var(--pdp-blue) 10%,transparent);color:var(--pdp-secondary)}
          .pdp-appts{display:flex;flex-direction:column;gap:8px}
          .pdp-appt{min-height:76px;border-radius:12px;border:1px solid var(--pdp-border);background:var(--pdp-base);padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px}
          .pdp-appt.upcoming{border-left:3px solid var(--pdp-accent)}
          .pdp-appt-left{display:flex;gap:10px;align-items:center;min-width:0}
          .pdp-appt-icon{width:38px;height:38px;border-radius:11px;border:1px solid color-mix(in srgb,var(--pdp-accent) 34%,transparent);background:color-mix(in srgb,var(--pdp-accent) 12%,transparent);color:var(--pdp-accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}
          .pdp-appt h5{font-size:15px;font-weight:700;margin-bottom:2px}
          .pdp-appt p{font-size:13px;color:var(--pdp-muted)}
          .pdp-status{height:30px;border-radius:999px;padding:0 12px;display:inline-flex;align-items:center;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border:1px solid var(--pdp-border)}
          .pdp-status-scheduled{color:var(--pdp-accent);border-color:color-mix(in srgb,var(--pdp-accent) 34%,transparent);background:color-mix(in srgb,var(--pdp-accent) 13%,transparent)}
          .pdp-status-completed{color:var(--pdp-green);border-color:color-mix(in srgb,var(--pdp-green) 34%,transparent);background:color-mix(in srgb,var(--pdp-green) 13%,transparent)}
          .pdp-status-cancelled{color:var(--pdp-red);border-color:color-mix(in srgb,var(--pdp-red) 34%,transparent);background:color-mix(in srgb,var(--pdp-red) 13%,transparent)}
          .pdp-status-no-show{color:var(--pdp-amber);border-color:color-mix(in srgb,var(--pdp-amber) 34%,transparent);background:color-mix(in srgb,var(--pdp-amber) 13%,transparent)}
          .pdp-status.plain{background:transparent;border-color:transparent;padding-right:0}
          @media print{
            @page{
              size:A4 portrait;
              margin:8mm;
            }
            html,body{
              background:#fff !important;
              -webkit-print-color-adjust:exact;
              print-color-adjust:exact;
            }
            body[data-patient-details-print="true"]{
              margin:0 !important;
              padding:0 !important;
              overflow:visible !important;
              display:flex !important;
              align-items:center !important;
              justify-content:center !important;
              min-height:100vh !important;
            }
            body[data-patient-details-print="true"] > *:not(.dialog-root){
              display:none !important;
            }
            body[data-patient-details-print="true"] .dialog-root{
              position:static !important;
              inset:auto !important;
              display:flex !important;
              align-items:center !important;
              justify-content:center !important;
              width:100% !important;
              height:100% !important;
              min-height:100vh !important;
              overflow:visible !important;
              padding:0 !important;
              margin:0 !important;
              z-index:auto !important;
            }
            body[data-patient-details-print="true"] .dialog-overlay{display:none !important}
            body[data-patient-details-print="true"] .dialog-panel{
              width:min(184mm, 100%) !important;
              max-width:184mm !important;
              max-height:none !important;
              overflow:visible !important;
              margin:0 auto !important;
              border:none !important;
              border-radius:0 !important;
              box-shadow:none !important;
              background:#fff !important;
            }
            body[data-patient-details-print="true"] .pdp-root{
              --pdp-surface:#ffffff !important;
              --pdp-elevated:#f8fafc !important;
              --pdp-base:#ffffff !important;
              --pdp-border:#d7e0ec !important;
              --pdp-border-bright:#c5d0e2 !important;
              --pdp-text:#111827 !important;
              --pdp-secondary:#334155 !important;
              --pdp-muted:#64748b !important;
              --pdp-accent:#00cdb6 !important;
              --pdp-blue:#3b82f6 !important;
              --pdp-red:#e11d48 !important;
              --pdp-violet:#7c3aed !important;
              --pdp-green:#059669 !important;
              --pdp-amber:#d97706 !important;
              border-radius:0 !important;
              font-size:11px !important;
            }
            body[data-patient-details-print="true"] .pdp-head{
              padding:0 0 8px !important;
              gap:8px !important;
            }
            body[data-patient-details-print="true"] .pdp-head-icon{
              width:34px !important;
              height:34px !important;
              border-radius:10px !important;
            }
            body[data-patient-details-print="true"] .pdp-head h1{font-size:16px !important}
            body[data-patient-details-print="true"] .pdp-head p{font-size:11px !important}
            body[data-patient-details-print="true"] .pdp-shell{
              margin:0 !important;
              border:1px solid #d7e0ec !important;
              border-radius:10px !important;
              break-inside:avoid !important;
              page-break-inside:avoid !important;
            }
            body[data-patient-details-print="true"] .pdp-back-btn,
            body[data-patient-details-print="true"] .pdp-actions,
            body[data-patient-details-print="true"] .pdp-tabs{display:none !important}
            body[data-patient-details-print="true"] .pdp-hero{
              padding:10px 12px !important;
              gap:10px !important;
            }
            body[data-patient-details-print="true"] .pdp-hero-main{gap:10px !important}
            body[data-patient-details-print="true"] .pdp-avatar{
              width:48px !important;
              height:48px !important;
              border-radius:12px !important;
              font-size:18px !important;
            }
            body[data-patient-details-print="true"] .pdp-dot{
              width:9px !important;
              height:9px !important;
              right:2px !important;
              bottom:2px !important;
              border-width:1px !important;
            }
            body[data-patient-details-print="true"] .pdp-name{
              font-size:23px !important;
              line-height:1.1 !important;
            }
            body[data-patient-details-print="true"] .pdp-meta{
              margin-top:4px !important;
              font-size:11px !important;
              gap:5px !important;
            }
            body[data-patient-details-print="true"] .pdp-tags{
              margin-top:6px !important;
              gap:5px !important;
            }
            body[data-patient-details-print="true"] .pdp-tag{
              height:20px !important;
              padding:0 7px !important;
              font-size:10px !important;
            }
            body[data-patient-details-print="true"] .pdp-stats{
              grid-template-columns:repeat(3,minmax(0,1fr)) !important;
            }
            body[data-patient-details-print="true"] .pdp-stat{
              padding:8px 10px !important;
            }
            body[data-patient-details-print="true"] .pdp-stat label{
              font-size:9px !important;
              margin-bottom:3px !important;
            }
            body[data-patient-details-print="true"] .pdp-stat strong{
              font-size:20px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary{
              padding:10px 12px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary-title{
              margin-bottom:8px !important;
              font-size:9px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary-grid{
              grid-template-columns:repeat(3,minmax(0,1fr)) !important;
              gap:8px 10px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary-icon{
              width:20px !important;
              height:20px !important;
              border-radius:6px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary-item{gap:6px !important}
            body[data-patient-details-print="true"] .pdp-summary-item label{
              font-size:8px !important;
              margin-bottom:1px !important;
            }
            body[data-patient-details-print="true"] .pdp-summary-item p{
              font-size:12px !important;
              line-height:1.25 !important;
            }
            body[data-patient-details-print="true"] .pdp-spent{
              margin-top:8px !important;
              height:34px !important;
              padding:0 10px !important;
            }
            body[data-patient-details-print="true"] .pdp-spent label{font-size:8px !important}
            body[data-patient-details-print="true"] .pdp-spent strong{font-size:18px !important}
            body[data-patient-details-print="true"] .pdp-content{
              display:none !important;
            }
            body[data-patient-details-print="true"] .pdp-panel-head{margin-bottom:8px !important}
            body[data-patient-details-print="true"] .pdp-panel-head h3{font-size:13px !important}
            body[data-patient-details-print="true"] .pdp-panel-head p{font-size:9px !important}
            body[data-patient-details-print="true"] .pdp-sub{margin-bottom:8px !important}
            body[data-patient-details-print="true"] .pdp-sub h4{font-size:11px !important;margin-bottom:4px !important}
            body[data-patient-details-print="true"] .pdp-box,
            body[data-patient-details-print="true"] .pdp-note,
            body[data-patient-details-print="true"] .pdp-appt{
              min-height:0 !important;
              padding:8px 10px !important;
              border-radius:8px !important;
            }
            body[data-patient-details-print="true"] .pdp-empty-icon{
              width:20px !important;
              height:20px !important;
              border-radius:6px !important;
            }
            body[data-patient-details-print="true"] .pdp-empty{gap:6px !important;font-size:11px !important}
            body[data-patient-details-print="true"] .pdp-note h4,
            body[data-patient-details-print="true"] .pdp-appt h5{font-size:12px !important}
            body[data-patient-details-print="true"] .pdp-note p,
            body[data-patient-details-print="true"] .pdp-appt p{font-size:10px !important;line-height:1.4 !important}
            body[data-patient-details-print="true"] .pdp-pill{
              height:16px !important;
              font-size:8px !important;
              padding:0 6px !important;
            }
            body[data-patient-details-print="true"] .pdp-chip{
              height:18px !important;
              font-size:9px !important;
              padding:0 6px !important;
            }
            body[data-patient-details-print="true"] .pdp-note-top{
              gap:6px !important;
              margin-bottom:4px !important;
            }
            body[data-patient-details-print="true"] .pdp-appt-head{
              margin-bottom:4px !important;
              gap:5px !important;
            }
            body[data-patient-details-print="true"] .pdp-appt-head h4{font-size:12px !important}
            body[data-patient-details-print="true"] .pdp-appt-head span{
              min-width:16px !important;
              height:16px !important;
              font-size:8px !important;
              padding:0 4px !important;
            }
            body[data-patient-details-print="true"] .pdp-appt-sections,
            body[data-patient-details-print="true"] .pdp-notes,
            body[data-patient-details-print="true"] .pdp-appts{
              gap:6px !important;
            }
            body[data-patient-details-print="true"] .pdp-appt-icon{
              width:20px !important;
              height:20px !important;
              border-radius:6px !important;
            }
            body[data-patient-details-print="true"] .pdp-status{
              height:18px !important;
              font-size:8px !important;
              padding:0 6px !important;
            }
            body[data-patient-details-print="true"] .pdp-photo-empty{
              min-height:70px !important;
              padding:8px !important;
              border-radius:8px !important;
            }
            body[data-patient-details-print="true"] .pdp-photo-empty .icon{
              width:20px !important;
              height:20px !important;
              margin-bottom:4px !important;
            }
            body[data-patient-details-print="true"] .pdp-photo-empty h4{font-size:11px !important}
            body[data-patient-details-print="true"] .pdp-photo-empty p{font-size:9px !important}
            body[data-patient-details-print="true"] .pdp-photo-actions,
            body[data-patient-details-print="true"] .pdp-photo-hint,
            body[data-patient-details-print="true"] .pdp-photo-error{
              display:none !important;
            }
            body[data-patient-details-print="true"] .pdp-box,
            body[data-patient-details-print="true"] .pdp-note,
            body[data-patient-details-print="true"] .pdp-appt{break-inside:avoid;page-break-inside:avoid}
            body[data-patient-details-print="true"] .pdp-notes .pdp-note:nth-child(n+3),
            body[data-patient-details-print="true"] .pdp-appts .pdp-appt:nth-child(n+4){
              display:none !important;
            }
          }
          @media (max-width:1024px){.pdp-shell{margin:0 16px 16px}.pdp-hero{padding:20px}.pdp-head{padding:18px 16px}.pdp-name{font-size:28px}.pdp-stats{grid-template-columns:1fr}.pdp-stat{border-right:none;border-bottom:1px solid var(--pdp-border)}.pdp-stat:last-child{border-bottom:none}.pdp-summary,.pdp-content{padding:18px 20px}.pdp-summary-grid{grid-template-columns:1fr 1fr}}
          @media (max-width:760px){.pdp-head{flex-direction:column;align-items:flex-start}.pdp-hero{flex-direction:column}.pdp-summary-grid{grid-template-columns:1fr}.pdp-spent{height:auto;padding:12px;flex-direction:column;align-items:flex-start}.pdp-back-btn{height:40px}.pdp-appt{flex-direction:column;align-items:flex-start}.pdp-status{margin-left:48px}}
        `}),e.jsxs("div",{className:"pdp-root",children:[e.jsxs("div",{className:"pdp-head",children:[e.jsxs("div",{className:"pdp-head-left",children:[e.jsx("div",{className:"pdp-head-icon",children:e.jsx(Je,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsx("h1",{children:"Patient Details"}),e.jsx("p",{children:"Clinical record and history"})]})]}),e.jsxs("button",{type:"button",className:"pdp-back-btn",onClick:n,children:[e.jsx(Ve,{className:"w-4 h-4"}),"Back to Patients"]})]}),e.jsxs("div",{className:"pdp-shell",children:[e.jsxs("div",{className:"pdp-hero",children:[e.jsxs("div",{className:"pdp-hero-main",children:[e.jsxs("div",{className:"pdp-avatar-wrap",children:[e.jsx("div",{className:"pdp-avatar",children:a.photoUrl?e.jsx("img",{src:a.photoUrl,alt:ne,className:"pdp-avatar-image"}):dt}),e.jsx("span",{className:"pdp-dot"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"pdp-name",children:ne}),e.jsxs("div",{className:"pdp-meta",children:[e.jsxs("span",{children:["ID ",a.id]}),e.jsx("span",{className:"pdp-meta-dot"}),e.jsxs("span",{children:["Last visit ",Qt(at,Q.length>0)]}),e.jsx("span",{className:"pdp-meta-dot"}),e.jsx("span",{children:rt})]}),e.jsxs("div",{className:"pdp-tags",children:[e.jsxs("span",{className:"pdp-tag",children:[H.length," Progress Notes"]}),e.jsxs("span",{className:"pdp-tag alt",children:[K.length," Appointments"]})]})]})]}),e.jsxs("div",{className:"pdp-actions",children:[e.jsxs("button",{type:"button",className:"pdp-action red",onClick:()=>{st()},disabled:!h||B,children:[e.jsx(pe,{className:"w-4 h-4"}),B?"Deleting...":"Delete"]}),e.jsxs("button",{type:"button",className:"pdp-action violet",onClick:()=>s?.(a),disabled:!s,children:[e.jsx(be,{className:"w-4 h-4"}),"Edit"]}),e.jsxs("button",{type:"button",className:"pdp-action accent",onClick:ht,children:[e.jsx(Rt,{className:"w-4 h-4"}),"Print"]})]})]}),e.jsxs("div",{className:"pdp-stats",children:[e.jsxs("div",{className:"pdp-stat",children:[e.jsx("label",{children:"Total Appointments"}),e.jsx("strong",{children:K.length})]}),e.jsxs("div",{className:"pdp-stat",children:[e.jsx("label",{children:"Progress Notes"}),e.jsx("strong",{children:H.length})]}),e.jsxs("div",{className:"pdp-stat",children:[e.jsx("label",{children:"Total Spent"}),e.jsx("strong",{className:"accent",children:$e(Se)})]})]}),e.jsxs("div",{className:"pdp-summary",children:[e.jsx("div",{className:"pdp-summary-title",children:"Patient Summary"}),e.jsxs("div",{className:"pdp-summary-grid",children:[e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx(Lt,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Age"}),e.jsx("p",{children:_e!==null?`${_e} yrs. old`:"-"})]})]}),e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx(Qe,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Birthdate"}),e.jsx("p",{children:Z(a.birthdate)})]})]}),e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx(ve,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Mobile"}),e.jsx("p",{children:a.contactNo||"-"})]})]}),e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx(J,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Record Created"}),e.jsx("p",{children:Z(a.createdAt)})]})]}),e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx(et,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Address"}),e.jsx("p",{children:a.address||"-"})]})]}),e.jsxs("div",{className:"pdp-summary-item",children:[e.jsx("div",{className:"pdp-summary-icon",children:e.jsx($t,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsx("label",{children:"Allergies"}),e.jsx("p",{className:"muted",children:a.allergies||"None recorded"})]})]})]}),e.jsxs("div",{className:"pdp-spent",children:[e.jsx("label",{children:"Total Spent"}),e.jsx("strong",{children:$e(Se)})]})]}),e.jsx("div",{className:"pdp-tabs",children:Jt.map(t=>{const r=t.icon;return e.jsxs("button",{type:"button",className:`pdp-tab ${b===t.key?"active":""}`,onClick:()=>l(t.key),children:[e.jsx(r,{className:"w-4 h-4"}),t.label]},t.key)})}),e.jsx("div",{className:"pdp-content",children:ft})]})]})]})}):null}const aa=d=>{const n=d.trim();if(!n)return"-";const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(n);if(a){const[,h,b,l]=a;return new Date(Number(h),Number(b)-1,Number(l)).toLocaleDateString()}const s=new Date(n);return Number.isNaN(s.getTime())?"-":s.toLocaleDateString()},ra=d=>{const n=d.trim();if(!n)return"-";const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(n),s=a?new Date(Number(a[1]),Number(a[2])-1,Number(a[3])):new Date(n);if(Number.isNaN(s.getTime()))return"-";const h=new Date;let b=h.getFullYear()-s.getFullYear();return(h.getMonth()<s.getMonth()||h.getMonth()===s.getMonth()&&h.getDate()<s.getDate())&&b--,String(Math.max(b,0))};function ha({openPatientId:d,onOpenPatientHandled:n}={}){const{patients:a,totalCount:s,deletePatient:h,fetchPatients:b,loading:l,error:g}=ue(),[D,B]=o.useState(""),[u,A]=o.useState(1),[E,k]=o.useState(!1),[v,z]=o.useState(!1),[F,M]=o.useState(null),[S,P]=o.useState(null);o.useEffect(()=>{const i=window.setTimeout(()=>{b(u,D)},D.trim()?250:0);return()=>window.clearTimeout(i)},[b,u,D]),o.useEffect(()=>{A(1)},[D]),o.useEffect(()=>{if(!S)return;const i=a.find(x=>x.id===S.id);i&&i!==S&&P(i)},[a,S]),o.useEffect(()=>{if(!d)return;const i=a.find(x=>x.id===d);i&&(P(i),z(!0),n?.())},[d,a,n]);const y=Math.max(1,Math.ceil(s/me)),R=s===0?0:(u-1)*me+1,m=Math.min(u*me,s),_=i=>{P(i),k(!0)},L=i=>{P(i),z(!0)},$=i=>{M(i)},O=async()=>{if(!F)return;if(!await h(F)){f.error("Failed to delete patient.","Please try again.");return}f.success("Patient deleted."),S?.id===F&&(P(null),z(!1)),M(null)},q=()=>{k(!1),P(null),b(u,D)},j=i=>{z(!1),P(i),k(!0)},C=i=>{$(i)};return e.jsxs("div",{className:"page-stack",children:[e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Patient Management"}),e.jsx("p",{className:"page-subtitle",children:"Manage patient records and information"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(xe,{onClick:()=>k(!0),className:"btn btn-primary",children:[e.jsx(Ze,{className:"w-4 h-4 mr-2"}),"Add Patient"]})})]}),e.jsxs(Be,{className:"panel",children:[e.jsx(Ee,{className:"panel-head",children:e.jsx(Fe,{className:"panel-title",children:"Search Patients"})}),e.jsx(Me,{className:"panel-body",children:e.jsx("div",{className:"form-panel",style:{padding:"14px"},children:e.jsxs("div",{className:"form-field",style:{position:"relative"},children:[e.jsx(Ot,{className:"absolute",style:{left:"12px",top:"50%",transform:"translateY(-50%)",width:"14px",height:"14px",color:"var(--text-muted)"}}),e.jsx(Nt,{placeholder:"Search by name or contact number...",value:D,onChange:i=>B(i.target.value),style:{paddingLeft:"34px"}})]})})})]}),e.jsxs(Be,{className:"panel",children:[e.jsx(Ee,{className:"panel-head",children:e.jsxs("div",{children:[e.jsx(Fe,{className:"panel-title",children:"Patients"}),e.jsx("p",{className:"panel-sub",children:"Active records"})]})}),e.jsxs(Me,{className:"panel-body",children:[g&&e.jsx("div",{style:{padding:"10px 12px",background:"rgba(244,63,94,0.12)",color:"var(--red)",borderRadius:"8px",fontSize:"12px",marginBottom:"12px"},children:g}),e.jsx("div",{className:"patients-table-wrap",children:e.jsxs("table",{className:"patients-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Birthdate"}),e.jsx("th",{children:"Contact"}),e.jsx("th",{children:"Address"}),e.jsx("th",{className:"cell-actions",children:"Actions"})]})}),e.jsx("tbody",{children:l?e.jsx(Ut,{columns:5,rows:5,avatarColumn:0,actionsColumn:4}):a.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,className:"patients-empty",children:"No patients found"})}):a.map(i=>{const x=jt({patientId:i.id,firstName:i.firstName,middleName:i.middleName,lastName:i.lastName,photoUrl:i.photoUrl});return e.jsxs("tr",{className:"patients-row",onClick:()=>L(i),onKeyDown:U=>{(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),L(i))},tabIndex:0,children:[e.jsx("td",{children:e.jsxs("div",{className:"patients-patient-cell",children:[e.jsx("span",{className:"patients-avatar",style:{background:x.gradient},children:x.photoUrl?e.jsx("img",{src:x.photoUrl,alt:`${i.firstName} ${i.lastName}`,className:"patients-avatar-image"}):x.initials}),e.jsxs("div",{className:"patients-patient-meta",children:[e.jsxs("div",{className:"patients-name",children:[i.firstName," ",i.lastName]}),e.jsxs("div",{className:"patients-meta-row",children:[e.jsxs("span",{className:"patients-meta-item",children:["ID: ",i.id]}),e.jsx("span",{className:"patients-meta-dot"}),e.jsxs("span",{className:"patients-meta-item",children:[ra(i.birthdate)," yrs"]})]})]})]})}),e.jsx("td",{children:e.jsxs("div",{className:"patients-info",children:[e.jsx(J,{className:"patients-info-icon"}),e.jsx("span",{children:aa(i.birthdate)})]})}),e.jsx("td",{children:e.jsxs("div",{className:"patients-info",children:[e.jsx(ve,{className:"patients-info-icon"}),e.jsx("span",{children:i.contactNo||"-"})]})}),e.jsx("td",{children:e.jsxs("div",{className:"patients-info",children:[e.jsx(et,{className:"patients-info-icon"}),e.jsx("span",{className:"patients-address-text",children:i.address||"-"})]})}),e.jsx("td",{className:"cell-actions",children:e.jsxs("div",{className:"patients-actions",children:[e.jsx("button",{type:"button",onClick:U=>{U.stopPropagation(),_(i)},className:"patients-action-btn edit","aria-label":"Edit patient",title:"Edit patient",children:e.jsx(be,{size:14})}),e.jsx("button",{type:"button",onClick:U=>{U.stopPropagation(),$(i.id)},className:"patients-action-btn delete","aria-label":"Delete patient",title:"Delete patient",children:e.jsx(pe,{size:14})})]})})]},i.id)})})]})}),e.jsxs("div",{className:"patients-pagination",children:[e.jsx("span",{className:"panel-sub",children:s===0?"No patient records":`Showing ${R}-${m} of ${s} patients`}),e.jsxs("div",{className:"patients-pagination-actions",children:[e.jsx(xe,{type:"button",variant:"outline",size:"sm",onClick:()=>A(i=>Math.max(1,i-1)),disabled:l||u<=1,"aria-label":"Previous patients page",children:e.jsx(Ve,{className:"w-4 h-4"})}),e.jsxs("span",{className:"panel-sub",children:["Page ",Math.min(u,y)," of ",y]}),e.jsx(xe,{type:"button",variant:"outline",size:"sm",onClick:()=>A(i=>Math.min(y,i+1)),disabled:l||u>=y,"aria-label":"Next patients page",children:e.jsx(qt,{className:"w-4 h-4"})})]})]})]})]}),e.jsx(Wt,{open:E,onClose:q,patient:S}),e.jsx(ta,{open:v,onClose:()=>{z(!1),P(null)},patient:S,onEdit:j,onDelete:C}),e.jsx(wt,{open:F!==null,onOpenChange:i=>!i&&M(null),children:e.jsxs(kt,{className:"dialog-panel",children:[e.jsxs(Pt,{className:"dialog-head",children:[e.jsx(Dt,{className:"panel-title",children:"Delete Patient"}),e.jsx(Ct,{className:"panel-sub",children:"Are you sure you want to delete this patient?"})]}),e.jsxs(At,{className:"dialog-foot",children:[e.jsx(zt,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(St,{onClick:O,className:"btn btn-danger",children:"Delete"})]})]})})]})}export{ha as PatientsPage};
