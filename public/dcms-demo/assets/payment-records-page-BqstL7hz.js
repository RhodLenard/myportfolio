import{r as t,j as e}from"./vendor-B4Lmo-tP.js";import{l as Oe,a as Be,k as Je,b as Qe,s as Xe,d as es,f as Ae,n as fe,e as Z,r as ke}from"./index-BCZ_PaPs.js";import{u as Ue,S as ce,a as oe,b as me,c as he,d as T}from"./select-BHszKDL9.js";import{D as ss,a as as,b as ts,c as rs,I as de,d as ls,B as L,A as is,e as ns,f as ds,g as cs,h as os,i as ms,j as hs,k as ps}from"./alert-dialog-C7LcDuP1.js";import{L as D}from"./label-Bgbp_wps.js";import{D as ze}from"./date-picker-BPN4hNGm.js";import{f as Ee,B as xs,T as us}from"./loading-states-8sqwPJAT.js";import{T as Me}from"./textarea-CK8WR_tO.js";import{W as _e,U as js,S as Ns,D as Ve,y as We,F as gs,P as fs,w as ys,z as Fe,T as Le}from"./icons-DCYerX4F.js";import{f as ve}from"./dates-DgIbn_Pt.js";import{C as le,c as ie,a as Re,b as He}from"./card-BNttwI5v.js";import"./ui-BG6isVGV.js";import"./radix-DkBJ0sSL.js";function vs({open:d,onOpenChange:h,payment:r}){const{addPayment:x,updatePayment:be}=Oe(),{patients:S,fetchPatients:pe}=Be(),{dentists:R,fetchDentists:we,getActiveDentists:De}=Ue(),{dentalRecords:Se,fetchDentalRecords:J,getDentalRecordsByPatient:xe}=Je(),{procedures:ue,fetchProcedures:K}=Qe(),[je,Q]=t.useState(!1),[p,H]=t.useState(""),[i,P]=t.useState(""),[I,f]=t.useState([]),[C,y]=t.useState(""),[$,O]=t.useState(""),[A,v]=t.useState(""),[B,k]=t.useState(""),[U,z]=t.useState(""),[Y,E]=t.useState("15"),[X,q]=t.useState("cash"),[ee,se]=t.useState(""),[b,ae]=t.useState(ve(new Date,"yyyy-MM-dd")),[_,te]=t.useState(""),[j,G]=t.useState(!1),[Ne,V]=t.useState(null),re=De(),s=R.length>0?R:re,l=t.useMemo(()=>Xe(S),[S]),o=t.useMemo(()=>es(ue),[ue]);t.useEffect(()=>{pe(),we(),J(),K()},[J,we,pe,K]),t.useEffect(()=>{if(r){H(r.patientId.toString()),P(r.dentistId.toString());const a=r.procedureType.split("/").map(n=>n.trim()),m=[],u=[];a.forEach(n=>{if(!n)return;const M=Ae(n,o);if(M){const w=fe(M.code);w&&m.push(w);return}u.push(n)}),f(Array.from(new Set(m))),u.length>0?(f(n=>n.includes("OTHER")?n:[...n,"OTHER"]),y(u.join("/"))):y(""),O(r.procedureDescription),v(r.income.toString()),k(r.others===0?"":r.others.toString()),z(r.penalty===0?"":r.penalty.toString()),E(r.commissionPercentage?.toString()||"15"),q(r.paymentMethod),se(r.remarks),ae(r.serviceDate),te(""),G(!1),V(null)}else c()},[d,r,o]),t.useEffect(()=>{!d||r||(te(""),f([]),y(""),O(""),v(""),k(""),z(""),P(""),G(!1),E("15"),V(null))},[p,b,d,r]),t.useEffect(()=>{if(!d||r||!p||!b)return;const a=`${p}|${b}`;if(a===_&&i)return;const m=parseInt(p,10);if(Number.isNaN(m))return;const u=xe(m).filter(g=>g.recordDate===b);if(u.length===0){V(!1),f([]),y("");return}V(!0);const n=[...u].sort((g,F)=>new Date(F.createdAt).getTime()-new Date(g.createdAt).getTime())[0];if(!n)return;const M=new Set,w=[];let W=0;n.treatments.forEach(g=>{const F=g.procedure?.trim();if(!F)return;const ge=Ae(F,o)?.code??null;ge?M.add(fe(ge)):w.push(F),W+=g.cost??0});const Ie=Array.from(M);if(w.length>0&&Ie.push("OTHER"),f(Ie),y(w.join("/")),!j&&n.dentistId){const g=n.dentistId.toString();P(g);const F=s.find(ge=>ge.id.toString()===g);F&&E(F.commissionPercentage.toString())}if(!A){const g=W>0?W.toString():"";v(g)}te(a)},[d,r,p,b,i,j,A,Se,xe,_,s,o]);const N=a=>{if(P(a),G(!0),!r){const m=s.find(u=>u.id.toString()===a);m&&E(m.commissionPercentage.toString())}},c=()=>{H(""),P(""),f([]),y(""),O(""),v(""),k(""),z(""),E("15"),q("cash"),se(""),ae(ve(new Date,"yyyy-MM-dd")),te(""),G(!1),V(null)},Ke=()=>s.find(a=>a.id.toString()===i),Pe=()=>parseFloat(Y)||0,Ye=()=>{const a=parseFloat(A)||0,m=parseFloat(B)||0,u=parseFloat(U)||0,n=Pe();return Math.round((a+m-u)*(n/100))},qe=I.filter(a=>a!=="OTHER").map(a=>o.find(m=>fe(m.code)===fe(a))?.label??a),Ge=C?C.split("/").map(a=>a.trim()).filter(Boolean):[],Te=[...qe,...Ge],Ze=async a=>{if(a.preventDefault(),!b){Z.error("Please select service date.");return}if(!p||!i||I.length===0||!A){Z.error("Please complete required fields.");return}Q(!0);const m=S.find(W=>W.id.toString()===p),u=Ke();let n=I.filter(W=>W!=="OTHER").join("/");I.includes("OTHER")&&C&&(n=n?`${n}/${C}`:C);const M={patientId:parseInt(p),patientName:m?Ee(m.firstName,m.lastName,m.middleName):"",dentistId:parseInt(i),dentistName:u?.name??"",procedureType:n,procedureDescription:$,income:parseFloat(A)||0,others:parseFloat(B)||0,penalty:parseFloat(U)||0,paymentMethod:X,commissionPercentage:Pe(),remarks:ee,serviceDate:b};let w=!1;if(r?w=await be(r.id,M):w=await x(M),Q(!1),w){Z.success(r?"Payment record updated.":"Payment record added."),h(!1),c();return}Z.error("Failed to save payment record.","Please try again.")};return e.jsx(ss,{open:d,onOpenChange:h,children:e.jsxs(as,{className:"dialog-panel payd-dialog max-h-[90vh] overflow-hidden p-0",children:[e.jsx("style",{children:`
          .payd-dialog {
            width: min(980px, calc(100vw - 64px)) !important;
            max-width: 980px !important;
          }

          .payd-form {
            display: flex;
            flex-direction: column;
            gap: 0;
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }

          .dialog-head + .payd-form {
            padding: 0;
            overflow: hidden;
          }

          .payd-body {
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

          .payd-section {
            padding: 24px 0;
            border-bottom: 1px solid var(--dialog-border);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .payd-section:last-of-type {
            border-bottom: none;
            padding-bottom: 0;
          }

          .payd-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--dialog-accent);
          }

          .payd-title svg {
            color: var(--dialog-accent);
          }

          .payd-panel {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 12px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .payd-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .payd-grid-3 {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }

          .payd-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .payd-date {
            max-width: 320px;
          }

          .payd-note {
            font-size: 14px;
            color: var(--dialog-muted);
          }

          .payd-commission-card {
            background: var(--dialog-base);
            border: 1px solid var(--dialog-border);
            border-radius: 10px;
            padding: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
          }

          .payd-commission-label {
            color: var(--dialog-muted);
            font-size: 13px;
            font-weight: 600;
          }

          .payd-commission-value {
            color: var(--dialog-accent);
            font-size: 24px;
            font-weight: 700;
          }

          @media (max-width: 860px) {
            .payd-grid-2,
            .payd-grid-3 {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 760px) {
            .payd-dialog {
              width: calc(100vw - 24px) !important;
              max-width: none !important;
            }

            .payd-body {
              padding: 0 20px;
            }

            .payd-date {
              max-width: 100%;
            }
          }
        `}),e.jsx(ts,{className:"dialog-head",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"dialog-icon",children:e.jsx(_e,{className:"w-6 h-6 text-white"})}),e.jsxs("div",{children:[e.jsx(rs,{className:"dialog-title",children:r?"Edit Payment Record":"New Payment Record"}),e.jsx("p",{className:"dialog-subtitle",children:r?"Update payment details":"Record a new payment transaction"})]})]})}),e.jsxs("form",{noValidate:!0,onSubmit:Ze,className:"payd-form",children:[e.jsxs("div",{className:"payd-body",children:[e.jsxs("div",{className:"payd-section",children:[e.jsxs("div",{className:"payd-title",children:[e.jsx(js,{className:"w-4 h-4"}),e.jsx("span",{children:"Patient & Dentist"})]}),e.jsx("div",{className:"payd-panel",children:e.jsxs("div",{className:"payd-grid-2",children:[e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Patient *"}),e.jsxs(ce,{typeahead:!0,value:p,onValueChange:H,children:[e.jsx(oe,{className:"bg-white",children:e.jsx(me,{placeholder:"Select patient"})}),e.jsx(he,{children:l.map(a=>e.jsx(T,{value:a.id.toString(),searchText:`${a.firstName} ${a.lastName} ${a.middleName??""} ${a.lastName} ${a.firstName} ${a.contactNo}`,children:Ee(a.firstName,a.lastName,a.middleName)},a.id))})]})]}),e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Dentist *"}),e.jsxs(ce,{typeahead:!0,value:i,onValueChange:N,children:[e.jsx(oe,{className:"bg-white",children:e.jsx(me,{placeholder:"Select dentist"})}),e.jsx(he,{children:s.map(a=>e.jsx(T,{value:a.id.toString(),searchText:a.name,children:a.name},a.id))})]})]})]})})]}),e.jsxs("div",{className:"payd-section",children:[e.jsxs("div",{className:"payd-title",children:[e.jsx(Ns,{className:"w-4 h-4"}),e.jsx("span",{children:"Service Details"})]}),e.jsxs("div",{className:"payd-panel",children:[e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Service Date *"}),e.jsx(ze,{className:"payd-date",value:b,onChange:a=>ae(a),required:!0})]}),e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Procedures (from dental record)"}),Ne===!0?e.jsx("div",{className:"procedure-chip-grid",children:Te.length>0?Te.map(a=>e.jsx("div",{className:"procedure-chip selected","aria-label":a,children:a},a)):e.jsx("span",{className:"payd-note",children:"No procedures found for this date."})}):Ne===!1?e.jsx("span",{className:"payd-note",children:"No dental record found for this date."}):e.jsx("span",{className:"payd-note",children:"Select patient and date to load procedures."})]})]})]}),e.jsxs("div",{className:"payd-section",children:[e.jsxs("div",{className:"payd-title",children:[e.jsx(Ve,{className:"w-4 h-4"}),e.jsx("span",{children:"Financial Details"})]}),e.jsxs("div",{className:"payd-panel",children:[e.jsxs("div",{className:"payd-grid-3",children:[e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Income (PHP) *"}),e.jsx(de,{type:"number",min:"0",step:"0.01",className:"bg-white",value:A,onChange:a=>v(a.target.value),placeholder:"0.00",required:!0})]}),e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Others (PHP)"}),e.jsx(de,{type:"number",min:"0",step:"0.01",className:"bg-white",value:B,onChange:a=>k(a.target.value),placeholder:"0.00"})]}),e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Penalty (PHP)"}),e.jsx(de,{type:"number",min:"0",step:"0.01",className:"bg-white",value:U,onChange:a=>z(a.target.value),placeholder:"0.00"})]})]}),e.jsxs("div",{className:"payd-grid-2",children:[e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Commission (%)"}),e.jsx(de,{type:"number",min:"0",max:"100",step:"1",className:"bg-white",value:Y,onChange:a=>E(a.target.value),placeholder:"15"})]}),e.jsxs("div",{className:"payd-commission-card",children:[e.jsxs("span",{className:"payd-commission-label",children:["Commission (",Pe(),"%)"]}),e.jsxs("span",{className:"payd-commission-value",children:["PHP ",Ye().toLocaleString()]})]})]})]})]}),e.jsxs("div",{className:"payd-section",children:[e.jsxs("div",{className:"payd-title",children:[e.jsx(We,{className:"w-4 h-4"}),e.jsx("span",{children:"Payment Method"})]}),e.jsx("div",{className:"payd-panel",children:e.jsxs(ce,{value:X,onValueChange:a=>q(a),children:[e.jsx(oe,{className:"bg-white",children:e.jsx(me,{})}),e.jsxs(he,{children:[e.jsx(T,{value:"cash",children:"Cash"}),e.jsx(T,{value:"gcash",children:"GCash"}),e.jsx(T,{value:"card",children:"Card"}),e.jsx(T,{value:"bank_transfer",children:"Bank Transfer"})]})]})})]}),e.jsxs("div",{className:"payd-section",children:[e.jsxs("div",{className:"payd-title",children:[e.jsx(gs,{className:"w-4 h-4"}),e.jsx("span",{children:"Additional Notes"})]}),e.jsxs("div",{className:"payd-panel",children:[e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Procedure Description"}),e.jsx(Me,{className:"bg-white",value:$,onChange:a=>O(a.target.value),placeholder:"Additional details about the procedure...",rows:2})]}),e.jsxs("div",{className:"payd-field",children:[e.jsx(D,{children:"Remarks"}),e.jsx(Me,{className:"bg-white",value:ee,onChange:a=>se(a.target.value),placeholder:"Any additional notes...",rows:2})]})]})]})]}),e.jsxs(ls,{className:"dialog-foot gap-2 sm:gap-0",children:[e.jsx(L,{type:"button",variant:"outline",onClick:()=>h(!1),className:"btn btn-ghost",children:"Cancel"}),e.jsx(L,{type:"submit",disabled:je,className:"btn btn-primary",children:e.jsx(xs,{loading:je,idleLabel:r?"Update":"Save Payment",loadingLabel:"Saving..."})})]})]})]})})}const $e={cash:{label:"CASH",variant:"cash"},gcash:{label:"GCASH",variant:"gcash"},card:{label:"CARD",variant:"card"},bank_transfer:{label:"BANK",variant:"bank"}},ye=d=>`₱${d.toLocaleString("en-PH",{maximumFractionDigits:0})}`,Ce=d=>{if(!d)return"N/A";const h=new Date(`${d}T00:00:00`);return Number.isNaN(h.getTime())?d:ve(h,"M/d/yyyy")},ne=50,bs=[90,180,365],ws=d=>{const h=new Date;return h.setHours(0,0,0,0),h.setDate(h.getDate()-d),ve(h,"yyyy-MM-dd")};function Hs({openPaymentFocus:d,onOpenPaymentHandled:h,resetFiltersToken:r,onOpenPatientDentalRecord:x}={}){const{payments:be,fetchPayments:S,deletePayment:pe,loading:R}=Oe(),{dentists:we,fetchDentists:De,getActiveDentists:Se}=Ue(),{patients:J,fetchPatients:xe}=Be(),[ue,K]=t.useState(!1),[je,Q]=t.useState(null),[p,H]=t.useState(""),[i,P]=t.useState(""),[I,f]=t.useState("all"),[C,y]=t.useState(null),[$,O]=t.useState(90),[A,v]=t.useState(0),[B,k]=t.useState(!1),[U,z]=t.useState(!1),Y=t.useMemo(()=>ws($),[$]),E=Se();t.useEffect(()=>{De(),xe()},[]),t.useEffect(()=>{i||(async()=>{const l=await S({fromDate:Y,limit:ne,offset:0,force:!0});v(l),k(l===ne)})()},[S,i,Y]),t.useEffect(()=>{if(!i)return;(async()=>{const l=await S({fromDate:i,toDate:i,limit:ne,offset:0,force:!0});v(l),k(!1)})()},[S,i]),t.useEffect(()=>{d&&(d.serviceDate&&P(d.serviceDate),H(d.patientName??""),f("all"),h?.())},[h,d]),t.useEffect(()=>{r!==void 0&&(H(""),P(""),f("all"),O(90))},[r]);const X=t.useMemo(()=>new Map(J.map(s=>[s.id,s])),[J]),q=s=>{Q(s),K(!0)},ee=s=>{y(s)},se=async()=>{if(!C)return;if(!await pe(C)){Z.error("Failed to delete payment record.","Please try again.");return}Z.success("Payment record deleted."),v(l=>Math.max(l-1,0)),y(null)},b=async()=>{if(U||i||!B)return;z(!0);const s=await S({fromDate:Y,limit:ne,offset:A,append:!0,force:!0});v(l=>l+s),k(s===ne),z(!1)},ae=()=>{Q(null),K(!0)},_=s=>{x&&x({patientId:s.patientId,patientName:s.patientName,serviceDate:s.serviceDate})},j=(s=>i?s.filter(l=>l.serviceDate===i):s)(be).filter(s=>{const l=s.patientName.toLowerCase().includes(p.toLowerCase())||s.procedureType.toLowerCase().includes(p.toLowerCase()),o=I==="all"||s.dentistId.toString()===I;return l&&o}),G=j.reduce((s,l)=>s+l.income,0),Ne=j.reduce((s,l)=>s+l.totalCommission,0),V=!R&&j.length>0,re=s=>{switch(s){case"gcash":return e.jsx(_e,{className:"w-4 h-4 text-blue-600"});case"card":return e.jsx(We,{className:"w-4 h-4 text-purple-600"});default:return e.jsx(Ve,{className:"w-4 h-4 text-green-600"})}};return e.jsxs("div",{className:"page-stack",children:[e.jsxs("div",{className:"page-head",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"page-title",children:"Payment Records"}),e.jsx("p",{className:"page-subtitle",children:"Record payments and auto-generate commissions"})]}),e.jsx("div",{className:"page-actions",children:e.jsxs(L,{onClick:ae,className:"btn btn-primary",children:[e.jsx(fs,{className:"w-4 h-4"}),"New Payment"]})})]}),e.jsxs("div",{className:"summary-grid",children:[e.jsx(le,{className:"stat-card teal",children:e.jsxs(ie,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Total Income"}),e.jsx("div",{className:"stat-icon",children:re("cash")})]}),e.jsxs("div",{className:"stat-value",children:["₱",G.toLocaleString()]}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Today"})})]})}),e.jsx(le,{className:"stat-card green",children:e.jsxs(ie,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Total Commission"}),e.jsx("div",{className:"stat-icon",children:re("gcash")})]}),e.jsxs("div",{className:"stat-value",children:["₱",Ne.toLocaleString()]}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Calculated"})})]})}),e.jsx(le,{className:"stat-card violet",children:e.jsxs(ie,{className:"panel-body",children:[e.jsxs("div",{className:"stat-header",children:[e.jsx("span",{className:"stat-label",children:"Records"}),e.jsx("div",{className:"stat-icon",children:re("card")})]}),e.jsx("div",{className:"stat-value",children:j.length}),e.jsx("div",{className:"stat-sub",children:e.jsx("span",{className:"stat-meta",children:"Filtered"})})]})})]}),e.jsxs(le,{className:"panel",children:[e.jsx(Re,{className:"panel-head",children:e.jsx(He,{className:"panel-title",children:"Filters"})}),e.jsx(ie,{className:"panel-body",children:e.jsxs("div",{className:"form-panel",style:{padding:"14px"},children:[e.jsxs("div",{className:"form-grid",style:{gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))"},children:[e.jsxs("div",{className:"form-field",style:{position:"relative"},children:[e.jsx("label",{className:"form-label",htmlFor:"payment-search",children:"Search"}),e.jsx(ys,{className:"absolute",style:{left:"12px",top:"50%",transform:"translateY(-30%)",width:"14px",height:"14px",color:"var(--text-muted)"}}),e.jsx(de,{id:"payment-search",placeholder:"Search patient or procedure...",value:p,onChange:s=>H(s.target.value),style:{paddingLeft:"34px"}})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{className:"form-label",htmlFor:"payment-date",children:"Date"}),e.jsx(ze,{id:"payment-date",value:i,onChange:P})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{className:"form-label",htmlFor:"payment-dentist",children:"Dentist"}),e.jsxs(ce,{typeahead:!0,value:I,onValueChange:f,children:[e.jsx(oe,{id:"payment-dentist",className:"payment-filter-select",children:e.jsx(me,{placeholder:"All Dentists"})}),e.jsxs(he,{children:[e.jsx(T,{value:"all",children:"All Dentists"}),E.map(s=>e.jsx(T,{value:s.id.toString(),searchText:s.name,children:s.name},s.id))]})]})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{className:"form-label",htmlFor:"payment-window-days",children:"Window"}),e.jsxs(ce,{typeahead:!0,value:String($),onValueChange:s=>O(Number(s)),disabled:!!i,children:[e.jsx(oe,{id:"payment-window-days",className:"payment-filter-select",children:e.jsx(me,{placeholder:"Select window"})}),e.jsx(he,{children:bs.map(s=>e.jsxs(T,{value:String(s),children:["Last ",s," days"]},s))})]})]})]}),e.jsx("div",{className:"cell-muted",style:{marginTop:"8px"},children:i?`Showing records for ${Ce(i)}.`:`Showing recent records from the last ${$} days.`})]})})]}),e.jsxs(le,{className:"panel",children:[e.jsx(Re,{className:"panel-head",children:e.jsx(He,{className:"panel-title",children:"Payment Records"})}),e.jsxs(ie,{className:"panel-body",children:[e.jsx("div",{className:`payment-records-table-wrap ${V?"hide-on-mobile":""}`,children:e.jsxs("table",{className:"payment-records-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Date"}),e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Dentist"}),e.jsx("th",{children:"Procedure"}),e.jsx("th",{className:"num",children:"Income"}),e.jsx("th",{className:"num",children:"Commission"}),e.jsx("th",{className:"center",children:"Payment"}),e.jsx("th",{className:"center",children:"Actions"})]})}),e.jsx("tbody",{children:R?e.jsx(us,{columns:8,rows:5,avatarColumn:1,actionsColumn:7}):j.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:8,className:"payment-records-empty",children:'No payment records found. Click "New Payment" to add one.'})}):j.map(s=>{const l=$e[s.paymentMethod],o=X.get(s.patientId),N=ke({patientId:s.patientId,patientName:s.patientName,firstName:o?.firstName,middleName:o?.middleName,lastName:o?.lastName,photoUrl:o?.photoUrl});return e.jsxs("tr",{className:`payment-record-row ${x?"payment-record-row-link":""}`,role:x?"button":void 0,tabIndex:x?0:void 0,onClick:()=>_(s),onKeyDown:c=>{x&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),_(s))},children:[e.jsx("td",{className:"payment-record-date",children:Ce(s.serviceDate)}),e.jsx("td",{children:e.jsxs("div",{className:"payment-record-patient",children:[e.jsx("span",{className:"payment-record-avatar",style:{background:N.gradient},children:N.photoUrl?e.jsx("img",{src:N.photoUrl,alt:s.patientName,className:"payment-record-avatar-image"}):N.initials}),e.jsx("span",{className:"payment-record-patient-name",children:s.patientName})]})}),e.jsx("td",{className:"payment-record-dentist",children:s.dentistName}),e.jsx("td",{children:e.jsx("span",{className:"payment-record-procedure-pill",children:(s.procedureType||"N/A").toUpperCase()})}),e.jsx("td",{className:"payment-record-income num",children:ye(s.income)}),e.jsx("td",{className:"payment-record-commission num",children:ye(s.totalCommission)}),e.jsx("td",{className:"center",children:e.jsx("span",{className:`payment-record-method payment-record-method-${l.variant}`,children:l.label})}),e.jsx("td",{className:"center",children:e.jsxs("div",{className:"payment-record-actions",children:[e.jsx(L,{variant:"ghost",size:"sm",onClick:c=>{c.stopPropagation(),q(s)},className:"row-action payment-action-edit","aria-label":"Edit payment",children:e.jsx(Fe,{className:"w-4 h-4"})}),e.jsx(L,{variant:"ghost",size:"sm",onClick:c=>{c.stopPropagation(),ee(s.id)},className:"row-action payment-action-delete","aria-label":"Delete payment",children:e.jsx(Le,{className:"w-4 h-4"})})]})})]},s.id)})})]})}),!R&&j.length>0&&e.jsx("div",{className:"payment-records-mobile-list",children:j.map(s=>{const l=$e[s.paymentMethod],o=X.get(s.patientId),N=ke({patientId:s.patientId,patientName:s.patientName,firstName:o?.firstName,middleName:o?.middleName,lastName:o?.lastName,photoUrl:o?.photoUrl});return e.jsxs("div",{className:`payment-record-card ${x?"payment-record-card-link":""}`,role:x?"button":void 0,tabIndex:x?0:void 0,onClick:()=>_(s),onKeyDown:c=>{x&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),_(s))},children:[e.jsxs("div",{className:"payment-record-card-head",children:[e.jsxs("div",{className:"payment-record-card-patient",children:[e.jsx("span",{className:"payment-record-avatar",style:{background:N.gradient},children:N.photoUrl?e.jsx("img",{src:N.photoUrl,alt:s.patientName,className:"payment-record-avatar-image"}):N.initials}),e.jsxs("div",{className:"payment-record-card-copy",children:[e.jsx("div",{className:"payment-record-patient-name",children:s.patientName}),e.jsxs("div",{className:"payment-record-card-meta",children:[Ce(s.serviceDate)," -"," ",s.dentistName]})]})]}),e.jsx("span",{className:"payment-record-procedure-pill",children:(s.procedureType||"N/A").toUpperCase()})]}),e.jsxs("div",{className:"payment-record-card-stats",children:[e.jsxs("div",{className:"payment-record-card-stat",children:[e.jsx("span",{children:"Income"}),e.jsx("strong",{children:ye(s.income)})]}),e.jsxs("div",{className:"payment-record-card-stat",children:[e.jsx("span",{children:"Commission"}),e.jsx("strong",{className:"commission",children:ye(s.totalCommission)})]}),e.jsxs("div",{className:"payment-record-card-stat",children:[e.jsx("span",{children:"Payment"}),e.jsx("em",{className:`payment-record-method payment-record-method-${l.variant}`,children:l.label})]})]}),e.jsxs("div",{className:"payment-record-card-actions",children:[e.jsx(L,{variant:"ghost",size:"sm",onClick:c=>{c.stopPropagation(),q(s)},className:"row-action payment-action-edit","aria-label":"Edit payment",children:e.jsx(Fe,{className:"w-4 h-4"})}),e.jsx(L,{variant:"ghost",size:"sm",onClick:c=>{c.stopPropagation(),ee(s.id)},className:"row-action payment-action-delete","aria-label":"Delete payment",children:e.jsx(Le,{className:"w-4 h-4"})})]})]},s.id)})}),!i&&!R&&e.jsx("div",{style:{display:"flex",justifyContent:"center",marginTop:"14px"},children:e.jsx(L,{type:"button",className:"btn btn-ghost",disabled:!B||U,onClick:()=>void b(),children:U?"Loading older...":B?"Load Older Records":"No More Older Records"})})]})]}),e.jsx(is,{open:C!==null,onOpenChange:s=>!s&&y(null),children:e.jsxs(ns,{className:"dialog-panel",children:[e.jsxs(ds,{className:"dialog-head",children:[e.jsx(cs,{className:"panel-title",children:"Delete Payment Record"}),e.jsx(os,{className:"panel-sub",children:"Are you sure you want to delete this payment record?"})]}),e.jsxs(ms,{className:"dialog-foot",children:[e.jsx(hs,{className:"btn btn-ghost",children:"Cancel"}),e.jsx(ps,{onClick:se,className:"btn btn-danger",children:"Delete"})]})]})}),e.jsx(vs,{open:ue,onOpenChange:K,payment:je})]})}export{Hs as PaymentRecordsPage};
