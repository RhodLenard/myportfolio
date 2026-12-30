import{r as i,j as e}from"./vendor-B4Lmo-tP.js";import{e as y,o as q,p as G,A as W}from"./index-BCZ_PaPs.js";import{u as le,S as ie,a as ne,b as de,c as ce,d as I}from"./select-BHszKDL9.js";import{u as re}from"./staff-store-Cy8u6_0r.js";import{D as oe,a as me,b as he,c as xe,I as o,d as pe,B as x,A as Y,e as K,f as Q,g as _,h as J,i as Z,j as M,k as ee}from"./alert-dialog-C7LcDuP1.js";import{C as N,c as f,a as U,b as z}from"./card-BNttwI5v.js";import{B as je,D as Xe,S as Ee}from"./loading-states-8sqwPJAT.js";import{L as r}from"./label-Bgbp_wps.js";import{S as F,U as Ne,p as fe,O as ge,D as ue,d as Ie,l as R,Q as Te,P as B,w as se,K as Oe,z as ae,T as te}from"./icons-DCYerX4F.js";import"./ui-BG6isVGV.js";import"./dates-DgIbn_Pt.js";import"./radix-DkBJ0sSL.js";const ve=m=>m.trim().replace(/^dr\.?\s*/i,""),Ue=m=>{const d=m.trim().replace(/\s+/g," ");if(!d)return"";const a=ve(d);return a?`Dr. ${a}`:"Dr."};function ze({open:m,onClose:d,dentist:a}){const{addDentist:C,updateDentist:P}=le(),[p,u]=i.useState(!1),[v,j]=i.useState(null),[t,n]=i.useState({name:"",specialty:"",contactNo:"",email:"",licenseNo:"",basicPay:"1600",overtime:"0",commissionPercentage:"15",status:"active"});i.useEffect(()=>{n(a?{name:ve(a.name),specialty:a.specialty,contactNo:a.contactNo,email:a.email,licenseNo:a.licenseNo,basicPay:a.basicPay.toString(),overtime:a.overtime.toString(),commissionPercentage:a.commissionPercentage.toString(),status:a.status}:{name:"",specialty:"",contactNo:"",email:"",licenseNo:"",basicPay:"1600",overtime:"0",commissionPercentage:"15",status:"active"}),j(null)},[a,m]);const S=async l=>{if(l.preventDefault(),j(null),!t.name.trim()){j("Please enter the dentist name.");return}u(!0);const g={name:Ue(t.name),specialty:t.specialty.trim(),contactNo:t.contactNo.trim(),email:t.email.trim(),licenseNo:t.licenseNo.trim(),basicPay:parseFloat(t.basicPay)||1600,overtime:parseFloat(t.overtime)||0,commissionPercentage:parseFloat(t.commissionPercentage)||15,status:t.status};let h;if(a?h=await P(a.id,g):h=await C(g),!h){u(!1),j("Failed to save dentist. Please try again.");return}u(!1),y.success(a?"Dentist updated.":"Dentist added."),d()};return e.jsx(oe,{open:m,onOpenChange:d,children:e.jsxs(me,{className:"dialog-panel ded-dialog max-h-[90vh] overflow-hidden p-0",children:[e.jsx("style",{children:`
          .ded-dialog {
            width: min(920px, calc(100vw - 64px)) !important;
            max-width: 920px !important;
          }

          .ded-form {
            display: flex;
            flex-direction: column;
            gap: 0;
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }

          .dialog-head + .ded-form {
            padding: 0;
            overflow: hidden;
          }

          .ded-body {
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

          .ded-section {
            padding: 24px 0;
            border-bottom: 1px solid var(--dialog-border);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .ded-section:last-of-type {
            border-bottom: none;
            padding-bottom: 0;
          }

          .ded-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--dialog-accent);
          }

          .ded-title svg {
            color: var(--dialog-accent);
          }

          .ded-panel {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 12px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .ded-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .ded-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .ded-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          @media (max-width: 860px) {
            .ded-grid-2,
            .ded-grid-2 {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 760px) {
            .ded-dialog {
              width: calc(100vw - 24px) !important;
              max-width: none !important;
            }

            .ded-body {
              padding: 0 20px;
            }
          }
        `}),e.jsx(he,{className:"dialog-head",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"dialog-icon",children:e.jsx(F,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx(xe,{className:"dialog-title",children:a?"Edit Dentist":"Add New Dentist"}),e.jsx("p",{className:"dialog-subtitle",children:a?"Update dentist information":"Add a new dental practitioner"})]})]})}),e.jsxs("form",{noValidate:!0,onSubmit:S,className:"ded-form",children:[e.jsxs("div",{className:"ded-body",children:[e.jsxs("div",{className:"ded-section",children:[e.jsxs("div",{className:"ded-title",children:[e.jsx(Ne,{className:"w-4 h-4 text-cyan-500"}),e.jsx("span",{children:"Personal Information"})]}),e.jsxs("div",{className:"ded-panel",children:[e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"name",children:"Full Name *"}),e.jsx(o,{id:"name",className:"bg-white",value:t.name,onChange:l=>n({...t,name:l.target.value}),placeholder:"e.g., Tine",required:!0})]}),e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"specialty",children:"Specialty"}),e.jsx(o,{id:"specialty",className:"bg-white",value:t.specialty,onChange:l=>n({...t,specialty:l.target.value}),placeholder:"e.g., Orthodontics, General Dentistry"})]})]})]}),e.jsxs("div",{className:"ded-section",children:[e.jsxs("div",{className:"ded-title",children:[e.jsx(fe,{className:"w-4 h-4 text-blue-500"}),e.jsx("span",{children:"Contact Information"})]}),e.jsx("div",{className:"ded-panel",children:e.jsxs("div",{className:"ded-grid-2",children:[e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"contactNo",children:"Contact Number"}),e.jsx(o,{id:"contactNo",className:"bg-white",value:t.contactNo,onChange:l=>n({...t,contactNo:l.target.value}),placeholder:"09XX-XXX-XXXX"})]}),e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"email",children:"Email"}),e.jsx(o,{id:"email",type:"email",className:"bg-white",value:t.email,onChange:l=>n({...t,email:l.target.value}),placeholder:"doctor@email.com"})]})]})})]}),e.jsxs("div",{className:"ded-section",children:[e.jsxs("div",{className:"ded-title",children:[e.jsx(ge,{className:"w-4 h-4 text-purple-500"}),e.jsx("span",{children:"License Information"})]}),e.jsxs("div",{className:"ded-panel",children:[e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"licenseNo",children:"License Number"}),e.jsx(o,{id:"licenseNo",className:"bg-white",value:t.licenseNo,onChange:l=>n({...t,licenseNo:l.target.value}),placeholder:"PRC License No."})]}),e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"status",children:"Status *"}),e.jsxs(ie,{value:t.status,onValueChange:l=>n({...t,status:l}),children:[e.jsx(ne,{id:"status",className:"bg-white",children:e.jsx(de,{})}),e.jsxs(ce,{children:[e.jsx(I,{value:"active",children:"Active"}),e.jsx(I,{value:"inactive",children:"Inactive"})]})]})]})]})]}),e.jsxs("div",{className:"ded-section",children:[e.jsxs("div",{className:"ded-title",children:[e.jsx(ue,{className:"w-4 h-4 text-green-500"}),e.jsx("span",{children:"Compensation"})]}),e.jsx("div",{className:"ded-panel",children:e.jsxs("div",{className:"ded-grid-2",children:[e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"basicPay",children:"Basic Pay (PHP)"}),e.jsx(o,{id:"basicPay",type:"number",min:"0",step:"0.01",className:"bg-white",value:t.basicPay,onChange:l=>n({...t,basicPay:l.target.value}),placeholder:"1600"})]}),e.jsxs("div",{className:"ded-field",children:[e.jsx(r,{htmlFor:"commissionPercentage",children:"Commission %"}),e.jsx(o,{id:"commissionPercentage",type:"number",min:"0",max:"100",step:"0.5",className:"bg-white",value:t.commissionPercentage,onChange:l=>n({...t,commissionPercentage:l.target.value}),placeholder:"15"})]})]})})]}),v&&e.jsxs("div",{className:"text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 flex items-center gap-2",children:[e.jsx(Ie,{className:"w-4 h-4"}),v]})]}),e.jsxs(pe,{className:"dialog-foot gap-2 sm:gap-0",children:[e.jsx(x,{type:"button",variant:"outline",onClick:d,disabled:p,className:"btn btn-ghost",children:"Cancel"}),e.jsx(x,{type:"submit",disabled:p,className:"btn btn-primary",children:e.jsx(je,{loading:p,idleLabel:a?"Update":"Add Dentist",loadingLabel:"Saving..."})})]})]})]})})}function Be({open:m,onOpenChange:d,staff:a}){const{addStaff:C,updateStaff:P}=re(),[p,u]=i.useState(!1),[v,j]=i.useState(""),[t,n]=i.useState("Staff"),[S,l]=i.useState("600"),[g,h]=i.useState(""),[b,A]=i.useState("active");i.useEffect(()=>{a?(j(a.name),n(a.position),l(a.dailyPay.toString()),h(a.contactNo),A(a.status)):X()},[a,m]);const X=()=>{j(""),n("Staff"),l("600"),h(""),A("active")},L=async c=>{if(c.preventDefault(),!v){y.error("Staff name is required.");return}u(!0);const k={name:v,position:t,dailyPay:parseFloat(S)||600,contactNo:g,status:b};let w=!1;if(a?w=await P(a.id,k):w=await C(k),u(!1),w){y.success(a?"Staff updated.":"Staff added."),d(!1),X();return}y.error("Failed to save staff.","Please try again.")};return e.jsx(oe,{open:m,onOpenChange:d,children:e.jsxs(me,{className:"dialog-panel std-dialog max-h-[90vh] overflow-hidden p-0",children:[e.jsx("style",{children:`
          .std-dialog {
            width: min(840px, calc(100vw - 64px)) !important;
            max-width: 840px !important;
          }

          .std-form {
            display: flex;
            flex-direction: column;
            gap: 0;
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }

          .dialog-head + .std-form {
            padding: 0;
            overflow: hidden;
          }

          .std-body {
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

          .std-section {
            padding: 24px 0;
            border-bottom: 1px solid var(--dialog-border);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .std-section:last-of-type {
            border-bottom: none;
            padding-bottom: 0;
          }

          .std-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--dialog-accent);
          }

          .std-title svg {
            color: var(--dialog-accent);
          }

          .std-panel {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 12px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .std-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .std-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          @media (max-width: 860px) {
            .std-grid-2 {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 760px) {
            .std-dialog {
              width: calc(100vw - 24px) !important;
              max-width: none !important;
            }

            .std-body {
              padding: 0 20px;
            }
          }
        `}),e.jsx(he,{className:"dialog-head",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"dialog-icon",children:e.jsx(R,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx(xe,{className:"dialog-title",children:a?"Edit Staff":"Add Staff"}),e.jsx("p",{className:"dialog-subtitle",children:a?"Update staff information":"Add a new staff member"})]})]})}),e.jsxs("form",{noValidate:!0,onSubmit:L,className:"std-form",children:[e.jsxs("div",{className:"std-body",children:[e.jsxs("div",{className:"std-section",children:[e.jsxs("div",{className:"std-title",children:[e.jsx(Ne,{className:"w-4 h-4 text-pink-500"}),e.jsx("span",{children:"Personal Information"})]}),e.jsx("div",{className:"std-panel",children:e.jsxs("div",{className:"std-grid-2",children:[e.jsxs("div",{className:"std-field",children:[e.jsx(r,{children:"Name *"}),e.jsx(o,{className:"bg-white",value:v,onChange:c=>j(c.target.value),placeholder:"Enter staff name",required:!0})]}),e.jsxs("div",{className:"std-field",children:[e.jsx(r,{children:"Contact No."}),e.jsx(o,{className:"bg-white",value:g,onChange:c=>h(c.target.value),placeholder:"09XX XXX XXXX"})]})]})})]}),e.jsxs("div",{className:"std-section",children:[e.jsxs("div",{className:"std-title",children:[e.jsx(Te,{className:"w-4 h-4 text-blue-500"}),e.jsx("span",{children:"Employment Details"})]}),e.jsx("div",{className:"std-panel",children:e.jsxs("div",{className:"std-grid-2",children:[e.jsxs("div",{className:"std-field",children:[e.jsx(r,{children:"Position"}),e.jsx(o,{className:"bg-white",value:t,onChange:c=>n(c.target.value),placeholder:"e.g., Staff, Assistant"})]}),e.jsxs("div",{className:"std-field",children:[e.jsx(r,{children:"Status"}),e.jsxs(ie,{value:b,onValueChange:c=>A(c),children:[e.jsx(ne,{className:"bg-white",children:e.jsx(de,{})}),e.jsxs(ce,{children:[e.jsx(I,{value:"active",children:"Active"}),e.jsx(I,{value:"inactive",children:"Inactive"})]})]})]})]})})]}),e.jsxs("div",{className:"std-section",children:[e.jsxs("div",{className:"std-title",children:[e.jsx(ue,{className:"w-4 h-4 text-green-500"}),e.jsx("span",{children:"Compensation"})]}),e.jsx("div",{className:"std-panel",children:e.jsxs("div",{className:"std-field",children:[e.jsx(r,{children:"Daily Pay (PHP)"}),e.jsx(o,{type:"number",min:"0",step:"0.01",className:"bg-white",value:S,onChange:c=>l(c.target.value),placeholder:"600"})]})})]})]}),e.jsxs(pe,{className:"dialog-foot gap-2 sm:gap-0",children:[e.jsx(x,{type:"button",variant:"outline",onClick:()=>d(!1),className:"btn btn-ghost",children:"Cancel"}),e.jsx(x,{type:"submit",disabled:p,className:"btn btn-primary",children:e.jsx(je,{loading:p,idleLabel:a?"Update":"Add Staff",loadingLabel:"Saving..."})})]})]})]})})}function Ze({activeTab:m}){const{dentists:d,fetchDentists:a,deleteDentist:C,loading:P}=le(),{staff:p,fetchStaff:u,deleteStaff:v,loading:j}=re(),[t,n]=i.useState(!1),[S,l]=i.useState(null),[g,h]=i.useState(null),[b,A]=i.useState(""),[X,L]=i.useState(!1),[c,k]=i.useState(null),[w,T]=i.useState(null),[O,ye]=i.useState("");i.useEffect(()=>{a(),u()},[]);const V=d.filter(s=>s.name.toLowerCase().includes(b.toLowerCase())||s.specialty.toLowerCase().includes(b.toLowerCase())||s.licenseNo.toLowerCase().includes(b.toLowerCase())),H=d.filter(s=>s.status==="active").length,be=s=>{l(s),n(!0)},we=async()=>{if(g){if(!await C(g)){y.error("Failed to delete dentist.","Please try again.");return}y.success("Dentist deleted."),h(null)}},Se=()=>{n(!1),l(null)},$=p.filter(s=>s.name.toLowerCase().includes(O.toLowerCase())||s.position.toLowerCase().includes(O.toLowerCase())),De=p.filter(s=>s.status==="active").length,Ce=p.filter(s=>s.status==="active").reduce((s,D)=>s+D.dailyPay,0),Pe=s=>{k(s),L(!0)},Ae=async s=>{T(s)},Le=async()=>{if(w){if(!await v(w)){y.error("Failed to delete staff.","Please try again.");return}y.success("Staff deleted."),T(null)}},ke=()=>{k(null),L(!0)};return e.jsxs("div",{className:"page-stack",children:[m==="dentists"&&e.jsxs("div",{className:"page-stack",children:[e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Dentist Profiles"}),e.jsx("p",{className:"page-subtitle",children:"Manage dentist information for commission tracking"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(x,{onClick:()=>n(!0),className:"btn btn-primary",children:[e.jsx(B,{className:"w-4 h-4 mr-2"}),"Add Dentist"]})})]}),e.jsxs("div",{className:"summary-grid",children:[e.jsx(N,{className:"stat-card teal",children:e.jsxs(f,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Total Dentists"}),e.jsx("div",{className:"stat-icon",children:e.jsx(F,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"stat-value",children:d.length}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Registered"})})]})}),e.jsx(N,{className:"stat-card green",children:e.jsxs(f,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Active"}),e.jsx("div",{className:"stat-icon",children:e.jsx(F,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"stat-value",children:H}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"On duty"})})]})}),e.jsx(N,{className:"stat-card amber",children:e.jsxs(f,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Inactive"}),e.jsx("div",{className:"stat-icon",children:e.jsx(F,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"stat-value",children:d.length-H}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Off duty"})})]})})]}),e.jsxs(N,{className:"panel",children:[e.jsx(U,{className:"panel-head",children:e.jsx(z,{className:"panel-title",children:"Search"})}),e.jsx(f,{className:"panel-body",children:e.jsx("div",{className:"form-panel",style:{padding:"14px"},children:e.jsxs("div",{className:"form-field",style:{position:"relative"},children:[e.jsx("label",{className:"form-label",htmlFor:"dentist-search",children:"Dentist"}),e.jsx(se,{className:"absolute",style:{left:"12px",top:"50%",transform:"translateY(-30%)",width:"14px",height:"14px",color:"var(--text-muted)"}}),e.jsx(o,{id:"dentist-search",placeholder:"Search by name, specialty, or license...",value:b,onChange:s=>A(s.target.value),style:{paddingLeft:"34px"}})]})})})]}),P?e.jsx(Xe,{rows:2}):V.length===0?e.jsx(N,{className:"panel",children:e.jsxs(f,{className:"panel-body",style:{textAlign:"center"},children:[e.jsx(F,{className:"w-12 h-12 mx-auto mb-4"}),e.jsx("h3",{className:"cell-strong",children:"No dentists found"}),e.jsx("p",{className:"cell-muted",style:{marginTop:"6px"},children:"Add your first dentist profile to get started."}),e.jsxs(x,{className:"btn btn-primary",style:{marginTop:"16px"},onClick:()=>n(!0),children:[e.jsx(B,{className:"w-4 h-4 mr-2"}),"Add Dentist"]})]})}):e.jsx("div",{className:"dentist-record-list",children:V.map(s=>{const D=q(s.name),E=G(s.id??s.name,W);return e.jsxs(N,{className:"panel dentist-record",children:[e.jsx("div",{className:"dentist-record-topline",style:{background:E}}),e.jsxs(f,{className:"dentist-record-body",children:[e.jsxs("div",{className:"dentist-record-head",children:[e.jsxs("div",{className:"dentist-record-head-left",children:[e.jsx("span",{className:"dentist-record-avatar",style:{background:E},children:D}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"dentist-record-name",children:s.name}),e.jsx("div",{className:"dentist-record-specialty",children:s.specialty||"General Dentistry"})]})]}),e.jsxs("span",{className:`status-pill dentist-record-status ${s.status==="active"?"status-confirmed":"status-cancelled"}`,children:[e.jsx("span",{className:"dentist-status-dot"}),s.status]})]}),e.jsx("div",{className:"dentist-record-divider"}),e.jsxs("div",{className:"dentist-record-contact",children:[s.contactNo&&e.jsxs("div",{className:"dentist-record-contact-item",children:[e.jsx(fe,{className:"w-4 h-4"}),e.jsx("span",{children:s.contactNo})]}),s.email&&e.jsxs("div",{className:"dentist-record-contact-item",children:[e.jsx(Oe,{className:"w-4 h-4"}),e.jsx("span",{children:s.email})]}),s.licenseNo&&e.jsxs("div",{className:"dentist-record-contact-item",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsxs("span",{children:["License: ",s.licenseNo]})]})]})]}),e.jsxs("div",{className:"dentist-record-foot",children:[e.jsxs("div",{className:"dentist-record-pay-row",children:[e.jsx("span",{className:"dentist-record-pay-label",children:"Basic Pay:"}),e.jsxs("span",{className:"dentist-record-pay-value",children:["₱",s.basicPay.toLocaleString()]}),e.jsx("span",{className:"dentist-record-pay-label",children:"Commission:"}),e.jsxs("span",{className:"dentist-record-commission-value",children:[s.commissionPercentage,"%"]})]}),e.jsxs("div",{className:"dentist-record-actions",children:[e.jsx(x,{variant:"ghost",size:"sm",onClick:()=>be(s),className:"row-action dentist-action-edit","aria-label":"Edit dentist",children:e.jsx(ae,{className:"w-4 h-4"})}),e.jsx(x,{variant:"ghost",size:"sm",className:"row-action danger dentist-action-delete",onClick:()=>h(s.id),"aria-label":"Delete dentist",children:e.jsx(te,{className:"w-4 h-4"})})]})]})]},s.id)})})]}),m==="staff"&&e.jsxs("div",{className:"page-stack",children:[e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Staff Management"}),e.jsx("p",{className:"page-subtitle",children:"Manage clinic staff members"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(x,{onClick:ke,className:"btn btn-primary",children:[e.jsx(B,{className:"w-4 h-4"}),"Add Staff"]})})]}),e.jsxs("div",{className:"summary-grid-2",children:[e.jsx(N,{className:"stat-card teal",children:e.jsxs(f,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Active Staff"}),e.jsx("div",{className:"stat-icon",children:e.jsx(R,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"stat-value",children:De}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"On duty"})})]})}),e.jsx(N,{className:"stat-card green",children:e.jsxs(f,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Total Daily Pay"}),e.jsx("div",{className:"stat-icon",children:e.jsx(R,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"stat-value",children:["₱",Ce.toLocaleString()]}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Active staff"})})]})})]}),e.jsxs(N,{className:"panel",children:[e.jsx(U,{className:"panel-head",children:e.jsx(z,{className:"panel-title",children:"Search"})}),e.jsx(f,{className:"panel-body",children:e.jsx("div",{className:"form-panel",style:{padding:"14px"},children:e.jsxs("div",{className:"form-field",style:{position:"relative"},children:[e.jsx("label",{className:"form-label",htmlFor:"staff-search",children:"Staff"}),e.jsx(se,{className:"absolute",style:{left:"12px",top:"50%",transform:"translateY(-30%)",width:"14px",height:"14px",color:"var(--text-muted)"}}),e.jsx(o,{id:"staff-search",placeholder:"Search staff...",value:O,onChange:s=>ye(s.target.value),style:{paddingLeft:"34px"}})]})})})]}),e.jsxs(N,{className:"panel",children:[e.jsx(U,{className:"panel-head",style:{justifyContent:"flex-start"},children:e.jsx(z,{className:"panel-title",children:"Staff List"})}),e.jsx(f,{className:"panel-body",children:j?e.jsx(Ee,{rows:4}):$.length===0?e.jsx("div",{className:"cell-center",style:{padding:"24px"},children:'No staff found. Click "Add Staff" to add one.'}):e.jsxs("div",{className:"staff-list-wrap",children:[e.jsxs("div",{className:"staff-list-head",children:[e.jsx("div",{children:"Name"}),e.jsx("div",{children:"Position"}),e.jsx("div",{children:"Daily Pay"}),e.jsx("div",{children:"Contact"}),e.jsx("div",{children:"Status"}),e.jsx("div",{className:"staff-col-right",children:"Actions"})]}),e.jsx("div",{className:"staff-list-body",children:$.map((s,D)=>{const E=q(s.name),Fe=G(s.id??s.name,W);return e.jsxs("div",{className:"staff-list-row",style:{animationDelay:`${D*45}ms`},children:[e.jsxs("div",{className:"staff-col-name",children:[e.jsx("span",{className:"staff-avatar",style:{background:Fe},children:E}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{className:"staff-name",children:s.name}),s.id?e.jsxs("div",{className:"staff-id",children:["ID: ",s.id]}):null]})]}),e.jsx("div",{className:"staff-position",children:e.jsx("span",{className:"staff-position-pill",children:s.position})}),e.jsxs("div",{className:"staff-pay",children:["₱",s.dailyPay.toLocaleString()]}),e.jsx("div",{className:"staff-contact",children:s.contactNo||"-"}),e.jsx("div",{className:"staff-status",children:e.jsxs("span",{className:`status-pill staff-status-pill ${s.status==="active"?"status-confirmed":"status-cancelled"}`,children:[e.jsx("span",{className:"staff-status-dot"}),s.status]})}),e.jsxs("div",{className:"staff-actions",children:[e.jsx(x,{variant:"ghost",size:"sm",onClick:()=>Pe(s),className:"row-action staff-action-edit","aria-label":"Edit staff",children:e.jsx(ae,{className:"w-4 h-4"})}),e.jsx(x,{variant:"ghost",size:"sm",onClick:()=>Ae(s.id),className:"row-action danger staff-action-delete","aria-label":"Delete staff",children:e.jsx(te,{className:"w-4 h-4"})})]})]},s.id)})})]})})]})]}),e.jsx(ze,{open:t,onClose:Se,dentist:S}),e.jsx(Y,{open:g!==null,onOpenChange:()=>h(null),children:e.jsxs(K,{className:"dialog-panel",children:[e.jsxs(Q,{className:"dialog-head",children:[e.jsx(_,{className:"panel-title",children:"Delete Dentist"}),e.jsx(J,{className:"panel-sub",children:"Are you sure you want to delete this dentist profile? This will not delete their commission records."})]}),e.jsxs(Z,{className:"dialog-foot",children:[e.jsx(M,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(ee,{onClick:we,className:"btn btn-danger",children:"Delete"})]})]})}),e.jsx(Y,{open:w!==null,onOpenChange:()=>T(null),children:e.jsxs(K,{className:"dialog-panel",children:[e.jsxs(Q,{className:"dialog-head",children:[e.jsx(_,{className:"panel-title",children:"Delete Staff"}),e.jsx(J,{className:"panel-sub",children:"Are you sure you want to delete this staff member?"})]}),e.jsxs(Z,{className:"dialog-foot",children:[e.jsx(M,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(ee,{onClick:Le,className:"btn btn-danger",children:"Delete"})]})]})}),e.jsx(Be,{open:X,onOpenChange:L,staff:c})]})}export{Ze as UsersPage};
