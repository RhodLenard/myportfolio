import{r as n,j as e}from"./vendor-B4Lmo-tP.js";import{a as Jt,u as Zt,k as er,l as tr,m as O,e as gt}from"./index-BCZ_PaPs.js";import{u as rr,S as ft,a as yt,b as vt,c as bt,d as z}from"./select-BHszKDL9.js";import{u as ar}from"./staff-store-Cy8u6_0r.js";import{E as sr,D as jt}from"./date-picker-BPN4hNGm.js";import{B as or}from"./loading-states-8sqwPJAT.js";import{a as nr,T as ir,P as lr}from"./icons-DCYerX4F.js";import{f as $}from"./dates-DgIbn_Pt.js";import"./ui-BG6isVGV.js";const Nt=w=>$(w,"yyyy-MM-dd"),cr=(w,C)=>{if(w==="monthly"){const D=new Date(C);D.setDate(1),D.setHours(0,0,0,0);const F=new Date(D);return F.setMonth(F.getMonth()+1),F.setDate(0),F.setHours(23,59,59,999),{startDate:D,endDate:F}}const E=new Date(C);E.setHours(0,0,0,0);const I=new Date(C);return I.setHours(23,59,59,999),{startDate:E,endDate:I}},k=w=>String(w??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),N=w=>{const C=String(w??""),E=C.replace(/"/g,'""');return`"${/^[=+\-@]/.test(C.trimStart())?`'${E}`:E}"`};function Nr(){const{patients:w,fetchPatients:C}=Jt(),{appointments:E,fetchAppointments:I}=Zt(),{dentalRecords:D,fetchDentalRecords:F}=er(),{payments:T,fetchPayments:B}=tr(),{dentists:dr,fetchDentists:Ze,getActiveDentists:wt}=rr(),{staff:pr,fetchStaff:et,getActiveStaff:St}=ar(),[l,kt]=n.useState("overview"),[W,tt]=n.useState(new Date),[rt,at]=n.useState(!1),[Dt,Pt]=n.useState(0),[v,$t]=n.useState("all"),[he,Ae]=n.useState({}),[q,Ce]=n.useState({}),[me,xe]=n.useState({}),[ue,Re]=n.useState({}),[g,Lt]=n.useState($(new Date,"yyyy-MM-dd")),[ge,Me]=n.useState({}),[_e,fe]=n.useState({}),[H,Q]=n.useState([]),[ye,Oe]=n.useState({}),[ve,ze]=n.useState({}),[be,Ie]=n.useState({}),[je,Fe]=n.useState({}),[Ne,Be]=n.useState(""),[U,Ge]=n.useState("idle"),[Et,We]=n.useState(""),[Tt,st]=n.useState(""),Y=n.useRef(null),b=wt(),we=b.map(t=>t.id).join(","),R=St(),At=R.map(t=>t.id).join(",");n.useEffect(()=>{C(),F(),Ze(),et()},[F,Ze,C,et]),n.useEffect(()=>{const t=g,r={},a={};R.forEach(o=>{r[o.id]=!1,a[o.id]=""}),Me(r),Ce(a),Be(""),(async()=>{const o=await Rt(t);o.length>0&&(Me(p=>{const d={...p};return o.forEach(h=>{d[h.staffId]=h.present}),d}),Ce(p=>{const d={...p};return o.forEach(h=>{const j=h.overtime===null||h.overtime===void 0?"":h.overtime.toString();d[h.staffId]=j==="0"||j==="0.0"||j==="0.00"?"":j}),d}));const s=await Mt(t);s!=null&&Be(s===0?"":s.toString());const i=await Ct(t);i.length>0?Q(i.map(p=>({...p,amount:p.amount==="0"||p.amount==="0.0"||p.amount==="0.00"?"":p.amount}))):Q([{label:"",amount:""}])})()},[g,At]),n.useEffect(()=>{fe(t=>{const r={...t};return b.forEach(a=>{r[a.id]===void 0&&(r[a.id]=!1)}),r}),xe(t=>{const r={...t};return b.forEach(a=>{r[a.id]===void 0&&(r[a.id]="")}),r})},[we]);const ot=async t=>{const{data:r,error:a}=await O.from("dentist_attendance").select("dentist_id,present,overtime").eq("report_date",t);return a?[]:r?.map(o=>({dentistId:o.dentist_id,present:o.present??!1,overtime:o.overtime??0}))??[]},He=(t,r="")=>{Ge(t),We(t==="error"?r:""),Y.current!==null&&window.clearTimeout(Y.current),(t==="saved"||t==="error")&&(Y.current=window.setTimeout(()=>{Ge("idle"),We("")},2400))};n.useEffect(()=>()=>{Y.current!==null&&window.clearTimeout(Y.current)},[]);const Ct=async t=>{const{data:r,error:a}=await O.from("daily_expenses").select("label,amount").eq("report_date",t).order("created_at",{ascending:!0});return a?[]:r?.map(o=>({label:o.label,amount:o.amount===null||o.amount===void 0?"":o.amount.toString(),savedLabel:o.label}))??[]},Rt=async t=>{const{data:r,error:a}=await O.from("staff_attendance").select("staff_id,present,overtime").eq("report_date",t);return a?[]:r?.map(o=>({staffId:o.staff_id,present:o.present??!1,overtime:o.overtime??0}))??[]},Mt=async t=>{const{data:r,error:a}=await O.from("daily_report_meta").select("balance_due").eq("report_date",t).maybeSingle();return a?null:r?.balance_due??null};n.useEffect(()=>{const t=g;fe(()=>{const r={};return b.forEach(a=>{r[a.id]=!1}),r}),xe(()=>{const r={};return b.forEach(a=>{r[a.id]=""}),r}),(async()=>{const r=await ot(t);r.length>0&&(fe(a=>{const o={...a};return r.forEach(s=>{o[s.dentistId]=s.present}),o}),xe(a=>{const o={...a};return r.forEach(s=>{const i=s.overtime===null||s.overtime===void 0?"":s.overtime.toString();o[s.dentistId]=i==="0"||i==="0.0"||i==="0.00"?"":i}),o}))})()},[g,we]),n.useEffect(()=>{const t=$(W,"yyyy-MM-dd");Ae({}),Re({}),(async()=>{const r=await ot(t);r.length!==0&&(Re(a=>{const o={...a};return r.forEach(s=>{o[s.dentistId]=s.present}),o}),Ae(a=>{const o={...a};return r.forEach(s=>{const i=s.overtime===null||s.overtime===void 0?"":s.overtime.toString();o[s.dentistId.toString()]=i==="0"||i==="0.0"||i==="0.00"?"":i}),o}))})()},[W,we]);const{startDate:_t,endDate:Ot}=cr(l,W),f=$(_t,"yyyy-MM-dd"),y=$(Ot,"yyyy-MM-dd"),ae=t=>{const r=new Date(t);return Number.isNaN(r.getTime())?t.slice(0,10):$(r,"yyyy-MM-dd")};n.useEffect(()=>{l==="patients"&&I()},[I,l]),n.useEffect(()=>{l!=="appointments"&&l!=="overview"||I({fromDate:f,toDate:y})},[y,I,l,f]),n.useEffect(()=>{l==="patients"&&B()},[B,l]),n.useEffect(()=>{l==="daily"&&B({fromDate:g,toDate:g})},[g,B,l]),n.useEffect(()=>{if(l==="patients"||l==="daily")return;const t=Nt(new Date),r=new Date;r.setDate(1),r.setHours(0,0,0,0);const a=Nt(r);(async()=>{if(await B({fromDate:f,toDate:y}),l==="overview"){await B({fromDate:a,toDate:t,append:!0});return}(f>t||y<t)&&await B({fromDate:t,toDate:t,append:!0})})()},[y,B,l,f]),n.useEffect(()=>{if(l!=="monthly"){Oe({});return}(async()=>{const{data:t,error:r}=await O.from("dentist_attendance").select("dentist_id,present,overtime,report_date").gte("report_date",f).lte("report_date",y);if(r||!t){Oe({});return}const a={};t.forEach(o=>{const s=o.report_date;a[s]||(a[s]={}),a[s][o.dentist_id]={present:o.present??!1,overtime:o.overtime??0}}),Oe(a)})()},[l,f,y,we]),n.useEffect(()=>{if(l!=="monthly"){ze({}),Ie({}),Fe({});return}(async()=>{const{data:t,error:r}=await O.from("staff_attendance").select("staff_id,present,overtime,report_date").gte("report_date",f).lte("report_date",y);if(!r&&t){const p={};t.forEach(d=>{const h=d.report_date;p[h]||(p[h]={}),p[h][d.staff_id]={present:d.present??!1,overtime:d.overtime??0}}),ze(p)}else ze({});const{data:a,error:o}=await O.from("daily_report_meta").select("report_date,balance_due").gte("report_date",f).lte("report_date",y);if(!o&&a){const p={};a.forEach(d=>{p[d.report_date]=d.balance_due??0}),Ie(p)}else Ie({});const{data:s,error:i}=await O.from("daily_expenses").select("report_date,amount").gte("report_date",f).lte("report_date",y);if(!i&&s){const p={};s.forEach(d=>{const h=d.report_date,j=d.amount??0;p[h]=(p[h]||0)+j}),Fe(p)}else Fe({})})()},[l,f,y]);const S=n.useMemo(()=>E.filter(t=>{const r=ae(t.appointmentDate);return r>=f&&r<=y}),[E,y,f]),M=n.useMemo(()=>T.filter(t=>{const r=ae(t.serviceDate);return r>=f&&r<=y}),[y,T,f]),x=n.useMemo(()=>l==="dentist"?M.filter(t=>v==="all"||t.dentistId.toString()===v):M,[M,l,v]),Ue=l==="patients"&&rt,Ye=n.useMemo(()=>Ue?w:w.filter(t=>{const r=ae(t.createdAt);return r?r>=f&&r<=y:!1}),[y,w,Ue,f]),Se=n.useMemo(()=>{const t=new Set;return M.forEach(r=>{r.dentistId&&t.add(r.dentistId)}),D.forEach(r=>{if(!r.dentistId)return;const a=ae(r.recordDate);if(a<f||a>y)return;r.treatments.some(s=>s.procedure.trim().length>0)&&t.add(r.dentistId)}),t},[D,y,M,f]),se=n.useMemo(()=>x.reduce((t,r)=>t+r.income,0),[x]),X=n.useMemo(()=>x.reduce((t,r)=>t+r.others,0),[x]),J=n.useMemo(()=>x.reduce((t,r)=>t+r.penalty,0),[x]),oe=n.useMemo(()=>x.reduce((t,r)=>t+r.totalCommission,0),[x]),Ve=n.useMemo(()=>b.find(t=>t.id.toString()===v),[b,v]),ke=n.useMemo(()=>v!=="all"?!!(ue[Number(v)]||Se.has(Number(v))):!1,[ue,Se,v]),ne=n.useMemo(()=>ke?Ve?.basicPay??1600:0,[Ve,ke]),ie=n.useMemo(()=>ke&&parseFloat(he[v]||"0")||0,[he,v,ke]),Ke=n.useMemo(()=>oe+ne+ie,[ne,ie,oe]),_=n.useMemo(()=>v==="all"?b.map(t=>{const a=x.filter(d=>d.dentistId===t.id).reduce((d,h)=>d+h.totalCommission,0),o=!!(ue[t.id]||Se.has(t.id)),s=o?t.basicPay??1600:0,i=parseFloat(he[t.id.toString()]||"0")||0,p=o?i:0;return{dentistId:t.id,dentistName:t.name,totalEarnings:a,basicPay:s,overtime:p,grandTotal:a+s+p,present:o}}).filter(t=>t.present||t.totalEarnings>0):[],[b,ue,Se,x,he,v]),G=n.useMemo(()=>x.reduce((t,r)=>t+r.income+r.others-r.penalty,0),[x]),nt=n.useMemo(()=>M.reduce((t,r)=>{const a=r.serviceDate;return t[a]||(t[a]=[]),t[a].push(r),t},{}),[M]),it=n.useMemo(()=>{if(l!=="monthly")return[];const t=new Set;return M.forEach(r=>{t.add(r.serviceDate)}),Object.keys(ye).forEach(r=>{t.add(r)}),Object.keys(ve).forEach(r=>{t.add(r)}),Object.keys(be).forEach(r=>{t.add(r)}),Object.keys(je).forEach(r=>{t.add(r)}),Array.from(t).sort((r,a)=>new Date(r).getTime()-new Date(a).getTime())},[be,ye,je,ve,M,l]),Z=n.useMemo(()=>it.map(t=>{const r=nt[t]??[],a=r.reduce((P,c)=>P+c.income,0),o=r.filter(P=>P.paymentMethod==="gcash").reduce((P,c)=>P+c.income,0),s=b.reduce((P,c)=>{const u=r.filter(de=>de.dentistId===c.id),L=u.reduce((de,pe)=>de+pe.totalCommission,0),K=ye[t]?.[c.id],re=!!(K?.present||u.length>0),ce=re?c.basicPay??1600:0,Te=re?K?.overtime??0:0;return P+(re?ce+L+Te:0)},0),i=ve[t]??{},p=R.reduce((P,c)=>{const u=i[c.id];if(!(u?.present??!1))return P;const K=u?.overtime??0;return P+c.dailyPay+K},0),d=be[t]??0,h=je[t]??0,j=o+s+p+h+d,Ee=a-j;return{date:t,gross:a,gcash:o,dentistPayouts:s,staffPay:p,balance:d,otherExpenses:h,totalExpenses:j,netProfit:Ee}}).filter(t=>t.gross!==0||t.otherExpenses!==0||t.totalExpenses!==0),[b,R,be,it,ye,je,ve,nt]),m=n.useMemo(()=>Z.reduce((t,r)=>({count:t.count+1,gross:t.gross+r.gross,gcash:t.gcash+r.gcash,dentistPayouts:t.dentistPayouts+r.dentistPayouts,staffPay:t.staffPay+r.staffPay,balance:t.balance+r.balance,otherExpenses:t.otherExpenses+r.otherExpenses,totalExpenses:t.totalExpenses+r.totalExpenses,netProfit:t.netProfit+r.netProfit}),{count:0,gross:0,gcash:0,dentistPayouts:0,staffPay:0,balance:0,otherExpenses:0,totalExpenses:0,netProfit:0}),[Z]),De=n.useMemo(()=>S.filter(t=>t.status==="completed").length,[S]),lt=$(new Date,"yyyy-MM-dd"),ct=n.useMemo(()=>T.filter(t=>t.serviceDate===lt),[T,lt]),qe=n.useMemo(()=>ct.reduce((t,r)=>t+r.income,0),[ct]),dt=n.useMemo(()=>{const t=new Date,r=t.getMonth(),a=t.getFullYear();return T.filter(o=>{const s=new Date(o.serviceDate);return s.getMonth()===r&&s.getFullYear()===a})},[T]),zt=n.useMemo(()=>dt.reduce((t,r)=>t+r.income,0),[dt]),It=()=>{let t="";if(l==="financial")t=`Date,Patient,Procedure,Income,Others,Penalty,Net Amount
`,x.forEach(s=>{const i=s.income+s.others-s.penalty;t+=`${new Date(s.serviceDate).toLocaleDateString()},${N(s.patientName)},${N(s.procedureType)},${s.income},${s.others},${s.penalty},${i}
`}),t+=`
TOTAL,,,${se},${X},${J},${G}
`;else if(l==="appointments")t=`Date,Time,Patient,Purpose,Status
`,S.forEach(s=>{t+=`${new Date(s.appointmentDate).toLocaleDateString()},${N(s.appointmentTime)},${N(s.patientName)},${N(s.purpose)},${N(s.status)}
`});else if(l==="monthly")t=`Date,Gross Sales,GCash,Dentist Payouts,Staff Pay,Expenses,Balance,Net Profit
`,Z.forEach(s=>{t+=`${new Date(s.date).toLocaleDateString()},${s.gross},${s.gcash},${s.dentistPayouts},${s.staffPay},${s.otherExpenses},${s.balance},${s.netProfit}
`}),t+=`
TOTAL,${m.gross},${m.gcash},${m.dentistPayouts},${m.staffPay},${m.otherExpenses},${m.balance},${m.netProfit}
`;else if(l==="patients")t=`Name,Contact,Visits,Records,Total Spent
`,Ye.forEach(s=>{const i=E.filter(h=>h.patientId===s.id),d=T.filter(h=>h.patientId===s.id).reduce((h,j)=>h+j.income+j.others-j.penalty,0);t+=`${N(`${s.firstName} ${s.lastName}`)},${N(s.contactNo)},${i.length},${D.filter(h=>h.patientId===s.id).length},${d}
`});else if(l==="dentist")if(v==="all"){t=`Dentist,Total Commission,Basic Pay,OT,Grand Total
`,_.forEach(i=>{t+=`${N(i.dentistName)},${i.totalEarnings},${i.basicPay},${i.overtime},${i.grandTotal}
`});const s=_.reduce((i,p)=>i+p.grandTotal,0);t+=`
OVERALL TOTAL,,,,${s}
`}else t=`No,Name of Patient,Procedure,Income,Others,Penalty,%Age,Total Commission,Remarks
`,x.forEach((s,i)=>{t+=`${i+1},${N(s.patientName)},${N(s.procedureType)},${s.income},${s.others},${s.penalty},${s.commissionPercentage}%,${s.totalCommission},${N(s.remarks??"")}
`}),t+=`
TOTAL,,,${se},${X},${J},,${oe}
`,t+=`BASIC PAY,,,,,,,,${ne}
`,t+=`OT,,,,,,,,${ie}
`,t+=`GRAND TOTAL,,,,,,,,${Ke}
`;else t=`Metric,Value
`,t+=`Total Patients,${w.length}
`,t+=`Total Appointments,${S.length}
`,t+=`Completed Appointments,${De}
`,t+=`Total Revenue,${G}
`,t+=`Today's Income,${qe}
`;const r=new Blob([t],{type:"text/csv"}),a=window.URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=`${l}-report-${$(new Date,"yyyy-MM-dd")}.csv`,o.click(),window.URL.revokeObjectURL(a)},Ft=()=>{const t=window.open("","","height=600,width=800");if(!t)return;let r=`
      <html>
        <head>
          <title>${l.charAt(0).toUpperCase()+l.slice(1)} Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #1f2937; margin-bottom: 10px; }
            .date { color: #6b7280; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; }
            th { background-color: #f3f4f6; font-weight: 600; }
            .total { font-weight: bold; background-color: #f9fafb; }
            .stat { margin: 10px 0; padding: 10px; background: #f3f4f6; border-radius: 5px; }
          </style>
        </head>
        <body>
          <h1>${l.charAt(0).toUpperCase()+l.slice(1)} Report</h1>
          <div class="date">${new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</div>
    `;if(l==="financial")r+=`
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Patient</th>
              <th>Procedure</th>
              <th>Income</th>
              <th>Others</th>
              <th>Penalty</th>
              <th>Net Amount</th>
            </tr>
          </thead>
          <tbody>
      `,x.forEach(a=>{const o=a.income+a.others-a.penalty;r+=`
          <tr>
            <td>${new Date(a.serviceDate).toLocaleDateString()}</td>
            <td>${k(a.patientName)}</td>
            <td>${k(a.procedureType)}</td>
            <td>&#8369;${a.income.toLocaleString()}</td>
            <td>&#8369;${a.others.toLocaleString()}</td>
            <td>&#8369;${a.penalty.toLocaleString()}</td>
            <td>&#8369;${o.toLocaleString()}</td>
          </tr>
        `}),r+=`
            <tr class="total">
              <td colspan="3">TOTAL</td>
              <td>&#8369;${se.toLocaleString()}</td>
              <td>&#8369;${X.toLocaleString()}</td>
              <td>&#8369;${J.toLocaleString()}</td>
              <td>&#8369;${G.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      `;else if(l==="appointments")r+=`
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Purpose</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
      `,S.forEach(a=>{r+=`
          <tr>
            <td>${new Date(a.appointmentDate).toLocaleDateString()}</td>
            <td>${k(a.appointmentTime)}</td>
            <td>${k(a.patientName)}</td>
            <td>${k(a.purpose)}</td>
            <td>${k(a.status)}</td>
          </tr>
        `}),r+="</tbody></table>";else if(l==="monthly")r+=`
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Gross Sales</th>
              <th>GCash</th>
              <th>Dentist Payouts</th>
              <th>Staff Pay</th>
              <th>Expenses</th>
              <th>Balance</th>
              <th>Net Profit</th>
            </tr>
          </thead>
          <tbody>
      `,Z.forEach(a=>{r+=`
          <tr>
            <td>${new Date(a.date).toLocaleDateString()}</td>
            <td>&#8369;${a.gross.toLocaleString()}</td>
            <td>&#8369;${a.gcash.toLocaleString()}</td>
            <td>&#8369;${a.dentistPayouts.toLocaleString()}</td>
            <td>&#8369;${a.staffPay.toLocaleString()}</td>
            <td>&#8369;${a.otherExpenses.toLocaleString()}</td>
            <td>&#8369;${a.balance.toLocaleString()}</td>
            <td>&#8369;${a.netProfit.toLocaleString()}</td>
          </tr>
        `}),r+=`
            <tr class="total">
              <td>TOTAL</td>
              <td>&#8369;${m.gross.toLocaleString()}</td>
              <td>&#8369;${m.gcash.toLocaleString()}</td>
              <td>&#8369;${m.dentistPayouts.toLocaleString()}</td>
              <td>&#8369;${m.staffPay.toLocaleString()}</td>
              <td>&#8369;${m.otherExpenses.toLocaleString()}</td>
              <td>&#8369;${m.balance.toLocaleString()}</td>
              <td>&#8369;${m.netProfit.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      `;else if(l==="dentist")if(v==="all"){r+=`
          <h2>All Dentists Summary</h2>
          <table>
            <thead>
              <tr>
                <th>Dentist</th>
                <th>Total Commission</th>
                <th>Basic Pay</th>
                <th>OT</th>
                <th>Grand Total</th>
              </tr>
            </thead>
            <tbody>
        `,_.forEach(o=>{r+=`
            <tr>
              <td>${k(o.dentistName)}</td>
              <td>&#8369;${o.totalEarnings.toLocaleString()}</td>
              <td>&#8369;${o.basicPay.toLocaleString()}</td>
              <td>&#8369;${o.overtime.toLocaleString()}</td>
              <td>&#8369;${o.grandTotal.toLocaleString()}</td>
            </tr>
          `});const a=_.reduce((o,s)=>o+s.grandTotal,0);r+=`
            <tr class="total">
              <td colspan="4">OVERALL TOTAL</td>
              <td>&#8369;${a.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
        `}else{const a=Ve?.name||"Dentist";r+=`
          <h2>Dentist: ${k(a)}</h2>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Name of Patient</th>
                <th>Procedure</th>
                <th>Income</th>
                <th>Others</th>
                <th>Penalty</th>
                <th>%Age</th>
                <th>Total Commission</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
        `,x.forEach((o,s)=>{r+=`
            <tr>
              <td>${s+1}</td>
              <td>${k(o.patientName)}</td>
              <td>${k(o.procedureType)}</td>
              <td>&#8369;${o.income.toLocaleString()}</td>
              <td>&#8369;${o.others.toLocaleString()}</td>
              <td>&#8369;${o.penalty.toLocaleString()}</td>
              <td>${o.commissionPercentage}%</td>
              <td>&#8369;${o.totalCommission.toLocaleString()}</td>
              <td>${k(o.remarks||"")}</td>
            </tr>
          `}),r+=`
            <tr class="total">
              <td colspan="3">TOTAL</td>
              <td>&#8369;${se.toLocaleString()}</td>
              <td>&#8369;${X.toLocaleString()}</td>
              <td>&#8369;${J.toLocaleString()}</td>
              <td></td>
              <td>&#8369;${oe.toLocaleString()}</td>
              <td></td>
            </tr>
            <tr>
              <td colspan="7">BASIC PAY</td>
              <td>&#8369;${ne.toLocaleString()}</td>
              <td></td>
            </tr>
            <tr>
              <td colspan="7">OT</td>
              <td>&#8369;${ie.toLocaleString()}</td>
              <td></td>
            </tr>
            <tr class="total">
              <td colspan="7">GRAND TOTAL</td>
              <td>&#8369;${Ke.toLocaleString()}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
        `}else r+=`
        <div class="stat">Total Patients: ${w.length}</div>
        <div class="stat">Total Appointments: ${S.length}</div>
        <div class="stat">Completed Appointments: ${De}</div>
        <div class="stat">Total Revenue: &#8369;${G.toLocaleString()}</div>
        <div class="stat">Today's Income: &#8369;${qe.toLocaleString()}</div>
      `;r+=`
        </body>
      </html>
    `,t.document.write(r),t.document.close(),t.focus(),setTimeout(()=>{t.print(),t.close()},250)},{dailyPayments:hr,dailyGross:ee,dailyGcash:le,dailyCash:Qe,dailyDentistPayouts:Xe,totalDailyDentistPayouts:Pe,presentStaff:pt,totalDailyStaffPay:$e,totalDailyExpenses:Le,dailyBalance:Je,dailyOnHand:V}=n.useMemo(()=>{const t=T.filter(c=>c.serviceDate===g),r=new Set;t.forEach(c=>{c.dentistId&&r.add(c.dentistId)}),D.forEach(c=>{if(!c.dentistId||ae(c.recordDate)!==g)return;c.treatments.some(L=>L.procedure.trim().length>0)&&r.add(c.dentistId)});const a=t.reduce((c,u)=>c+u.income,0),o=t.filter(c=>c.paymentMethod==="gcash").reduce((c,u)=>c+u.income,0),s=t.filter(c=>c.paymentMethod==="cash").reduce((c,u)=>c+u.income,0),i=b.map(c=>{const L=t.filter(pe=>pe.dentistId===c.id).reduce((pe,Xt)=>pe+Xt.totalCommission,0),K=parseFloat(me[c.id]||"0")||0,re=r.has(c.id),ce=re||(_e[c.id]??!1),Te=ce?c.basicPay:0,de=ce?Te+L+K:0;return{id:c.id,name:c.name,basicPay:Te,commission:L,overtime:K,total:de,present:ce,autoPresent:re}}),p=i.reduce((c,u)=>c+u.total,0),d=R.filter(c=>ge[c.id]),h=d.reduce((c,u)=>{const L=parseFloat(q[u.id]||"0")||0;return c+u.dailyPay+L},0),j=H.reduce((c,u)=>{const L=parseFloat(u.amount||"0")||0;return c+L},0),Ee=parseFloat(Ne)||0,P=a-o-p-h-j-Ee;return{dailyPayments:t,dailyGross:a,dailyGcash:o,dailyCash:s,dailyDentistPayouts:i,totalDailyDentistPayouts:p,presentStaff:d,totalDailyStaffPay:h,totalDailyExpenses:j,dailyBalance:Ee,dailyOnHand:P}},[b,R,Ne,H,g,D,_e,me,T,ge,q]),A=t=>`₱${t.toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2})}`,te=t=>`₱-${Math.abs(t).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2})}`,ht=t=>t.split(" ").filter(Boolean).map(r=>r[0]).join("").slice(0,2).toUpperCase(),mt=["linear-gradient(135deg, rgba(139,92,246,0.45), rgba(124,58,237,0.28))","linear-gradient(135deg, rgba(14,116,144,0.45), rgba(15,118,110,0.28))","linear-gradient(135deg, rgba(5,150,105,0.45), rgba(16,185,129,0.28))","linear-gradient(135deg, rgba(29,78,216,0.45), rgba(59,130,246,0.28))","linear-gradient(135deg, rgba(180,83,9,0.45), rgba(217,119,6,0.28))"],xt=t=>mt[t%mt.length],Bt=l==="daily"?"Daily Income":"Today's Income",Gt=l==="daily"?ee:qe,Wt=(l==="daily"?new Date(`${g}T00:00:00`):new Date).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});n.useEffect(()=>{Ge("idle"),We(""),st(""),Y.current!==null&&window.clearTimeout(Y.current)},[g]);const Ht=(t,r)=>{Me(a=>({...a,[t]:r}))},Ut=(t,r)=>{fe(o=>({...o,[t]:r})),$(W,"yyyy-MM-dd")===g&&Re(o=>({...o,[t]:r}))},ut=(t,r,a)=>{Q(o=>o.map((s,i)=>i===t?{...s,[r]:a}:s))},Yt=()=>{Q(t=>[...t,{label:"",amount:""}])},Vt=t=>{Q(r=>{const a=r.filter((o,s)=>s!==t);return a.length>0?a:[{label:"",amount:""}]})},Kt=async()=>{He("saving");const t=g,r=b.map(d=>({dentist_id:d.id,report_date:t,present:_e[d.id]||!1,overtime:parseFloat(me[d.id]||"0")||0})),a=R.map(d=>({staff_id:d.id,report_date:t,present:ge[d.id]||!1,overtime:parseFloat(q[d.id]||"0")||0})),o=parseFloat(Ne||"0")||0,s=H.map(d=>({label:d.label.trim(),amount:parseFloat(d.amount||"0")||0})).filter(d=>d.label.length>0),{error:i}=await O.rpc("save_daily_report",{p_report_date:t,p_balance_due:o,p_gross:ee,p_gcash:le,p_cash:Qe,p_dentist_payouts_total:Pe,p_staff_pay_total:$e,p_expenses_total:Le,p_on_hand:V,p_dentist_rows:r,p_staff_rows:a,p_expense_rows:s});if(i){He("error",i.message),gt.error("Failed to save daily report.",i.message.includes("save_daily_report")?"Run the new SQL migration for save_daily_report RPC first.":i.message);return}Q(d=>d.map(h=>({...h,savedLabel:h.label.trim()||void 0})));const p=new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});st(p),He("saved"),gt.success("Daily report saved.",`${t} at ${p}`)},qt=()=>{const t=window.open("","","height=600,width=800");if(!t)return;const r=new Date(g).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});let a=`
      <html>
        <head>
          <title>Daily Report - ${r}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; max-width: 400px; margin: 0 auto; }
            h1 { color: #1f2937; font-size: 18px; margin-bottom: 5px; }
            .date { color: #6b7280; margin-bottom: 20px; font-size: 14px; }
            .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
            .row.total { font-weight: bold; background: #f3f4f6; padding: 10px; margin-top: 10px; }
            .label { color: #374151; }
            .value { color: #111827; font-weight: 500; }
            .section { margin-top: 15px; padding-top: 10px; border-top: 2px solid #e5e7eb; }
            .section-title { font-weight: bold; color: #6b7280; font-size: 12px; margin-bottom: 5px; }
            .highlight { color: #059669; font-weight: bold; }
            .gcash { color: #2563eb; }
          </style>
        </head>
        <body>
          <h1>Daily Report</h1>
          <div class="date">${r}</div>
          
          <div class="row">
            <span class="label">Gross</span>
            <span class="value">&#8369;${ee.toLocaleString()}</span>
          </div>
          <div class="row">
            <span class="label gcash">GCash</span>
            <span class="value gcash">&#8369;${le.toLocaleString()}</span>
          </div>
          
          <div class="section">
            <div class="section-title">DENTIST PAYOUTS</div>
    `;Xe.filter(o=>o.present).forEach(o=>{a+=`
        <div class="row">
          <span class="label">${k(o.name)}</span>
          <span class="value">&#8369;${o.total.toLocaleString()}</span>
        </div>
      `}),a+=`
          <div class="section">
            <div class="section-title">STAFF PAY</div>
    `,pt.forEach(o=>{a+=`
        <div class="row">
          <span class="label">${k(o.name)}</span>
          <span class="value">&#8369;${o.dailyPay.toLocaleString()}</span>
        </div>
      `}),a+=`
          </div>

          <div class="section">
            <div class="section-title">EXPENSES</div>
    `,H.filter(o=>o.label&&parseFloat(o.amount||"0")!==0).forEach(o=>{const s=parseFloat(o.amount||"0")||0;a+=`
        <div class="row">
          <span class="label">${k(o.label)}</span>
          <span class="value">&#8369;${s.toLocaleString()}</span>
        </div>
      `}),a+=`
          </div>
          
          <div class="row">
            <span class="label">Balance Due</span>
            <span class="value">&#8369;${Je.toLocaleString()}</span>
          </div>
          
          <div class="row total">
            <span class="label highlight">On Hand</span>
            <span class="value highlight">&#8369;${V.toLocaleString()}</span>
          </div>
        </body>
      </html>
    `,t.document.write(a),t.document.close(),t.focus(),setTimeout(()=>{t.print(),t.close()},250)},Qt=()=>{let t=`Daily Report Date,${g}

`;t+=`Category,Name,Amount
`,t+=`Income,Gross,${ee}
`,t+=`Income,GCash,${le}
`,t+=`Income,Cash,${Qe}
`,Xe.filter(s=>s.present).forEach(s=>{t+=`Dentist Payout,${N(s.name)},${s.total}
`}),pt.forEach(s=>{const i=parseFloat(q[s.id]||"0")||0,p=s.dailyPay+i;t+=`Staff Pay,${N(s.name)},${p}
`}),H.filter(s=>s.label&&parseFloat(s.amount||"0")!==0).forEach(s=>{const i=parseFloat(s.amount||"0")||0;t+=`Expense,${N(s.label)},${i}
`}),t+=`Summary,Total Dentist Payouts,${Pe}
`,t+=`Summary,Total Staff Pay,${$e}
`,t+=`Summary,Total Expenses,${Le}
`,t+=`Summary,Balance Due,${Je}
`,t+=`Summary,On Hand,${V}
`;const r=new Blob([t],{type:"text/csv"}),a=window.URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=`daily-report-${g}.csv`,o.click(),window.URL.revokeObjectURL(a)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`


        .reports-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
          color: var(--text-primary);
          font-family: "DM Sans", sans-serif;
        }

        .reports-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
        }

        .reports-header-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-left: auto;
        }

        .reports-title {
          font-family: "Outfit", sans-serif;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.4px;
          color: var(--text-primary);
        }

        .reports-subtitle {
          font-size: 15px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .reports-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          font-family: "DM Sans", sans-serif;
          transition: all 0.2s;
        }

        .reports-btn svg {
          width: 13px;
          height: 13px;
        }

        .reports-btn--primary {
          background: var(--accent);
          color: #000;
          box-shadow: 0 0 18px rgba(0, 229, 204, 0.3);
        }

        .reports-btn--primary:hover {
          background: #00fff5;
          box-shadow: 0 0 26px rgba(0, 229, 204, 0.5);
          transform: translateY(-1px);
        }

        .reports-btn--ghost {
          background: var(--bg-glass);
          color: var(--text-secondary);
          border: 1px solid var(--border);
        }

        .reports-btn--ghost:hover {
          border-color: var(--border-bright);
          color: var(--text-primary);
        }

        .reports-export {
          position: relative;
        }

        .reports-export summary {
          list-style: none;
        }

        .reports-export-trigger {
          list-style: none;
        }

        .reports-export summary::-webkit-details-marker {
          display: none;
        }

        .reports-export-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          min-width: 200px;
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 8px;
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.35);
          opacity: 0;
          transform: translateY(-4px);
          pointer-events: none;
          transition: all 0.2s;
          z-index: 20;
        }

        .reports-export[open] .reports-export-menu {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .reports-export-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reports-export-item svg {
          width: 14px;
          height: 14px;
        }

        .reports-export-item:hover {
          background: var(--bg-glass);
          color: var(--text-primary);
        }

        .reports-income {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          animation: fadeUp 0.4s ease both;
        }

        .reports-income-label {
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: var(--text-muted);
          font-weight: 500;
          margin-bottom: 6px;
        }

        .reports-income-value {
          font-family: "Outfit", sans-serif;
          font-size: clamp(22px, 1.8vw, 28px);
          font-weight: 800;
          letter-spacing: -0.2px;
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1, "lnum" 1;
          color: var(--text-primary);
          line-height: 1.1;
          max-width: 100%;
          white-space: normal;
          overflow-wrap: anywhere;
          display: block;
        }

        .reports-income-date {
          font-size: 11.5px;
          color: var(--text-muted);
          margin-top: 6px;
        }

        .reports-income-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--accent-dim);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .reports-income-icon svg {
          width: 15px;
          height: 15px;
        }

        .reports-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px;
          animation: fadeUp 0.4s ease both;
        }

        .reports-settings-title {
          font-family: "Outfit", sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.2px;
        }

        .reports-settings {
          position: relative;
          overflow: visible;
          z-index: 20;
        }

        .reports-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .reports-grid--secondary {
          margin-top: 14px;
        }

        .reports-grid--end {
          align-items: end;
        }

        .reports-grid--single {
          grid-template-columns: minmax(0, 1fr);
        }

        .reports-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .reports-field--date {
          width: min(100%, 320px);
          justify-self: start;
        }

        .reports-field--date .date-picker,
        .reports-field--date .date-trigger,
        .reports-field--date .reports-month-picker {
          width: 100%;
        }

        .reports-label {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .reports-control {
          height: 42px;
          width: 100%;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 10px 14px;
          color: var(--text-primary);
          font-size: 15px;
          font-family: "DM Sans", sans-serif;
          transition: all 0.2s;
          outline: none;
          appearance: none;
        }

        .reports-control:focus {
          border-color: var(--accent);
          box-shadow: none;
        }

        .reports-control:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .reports-control option {
          background: var(--bg-surface);
          color: var(--text-primary);
        }

        .reports-select {
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%236b7a90' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 16px center;
          padding-right: 44px;
        }

        .reports-control[type="date"] {
          color-scheme: dark;
        }

        .reports-month-picker {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-right: 12px;
          overflow: visible;
          cursor: pointer;
        }

        .reports-month-picker .date-month-year {
          width: 100%;
          align-items: flex-start;
          min-width: 0;
        }

        .reports-month-picker .date-month-year-labels {
          width: 100%;
          justify-content: flex-start;
          gap: 6px;
        }

        .reports-month-picker .date-month-year-btn {
          font-family: "DM Sans", sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          padding: 2px 4px;
          border-radius: 6px;
          line-height: 1.2;
        }

        .reports-month-picker .date-month-year-btn.year {
          font-size: 15px;
          font-style: normal;
          color: var(--text-secondary);
          opacity: 0.92;
        }

        .reports-month-picker .date-month-year-btn:hover {
          background: var(--accent-dim);
          color: var(--accent);
        }

        .reports-month-picker .date-month-year-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          width: min(320px, calc(100vw - 80px));
          z-index: 60;
        }

        .reports-month-picker .date-month-year-list {
          border-radius: 10px;
          border: 1px solid var(--border-bright);
          background: var(--bg-surface);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
        }

        .reports-month-picker .date-month-year-option {
          color: var(--text-secondary);
        }

        .reports-month-picker .date-month-year-option:hover {
          background: var(--accent-dim);
          color: var(--text-primary);
        }

        .reports-month-picker .date-month-year-option.active {
          border-color: var(--accent-glow);
          background: linear-gradient(135deg, var(--accent), #00b89a);
          color: #ffffff;
        }

        .reports-month-icon {
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          opacity: 0.9;
        }

        .reports-month-icon svg {
          width: 16px;
          height: 16px;
        }

        .reports-control--sm {
          height: 36px;
          padding: 6px 10px;
          font-size: 13px;
        }

        .reports-stats-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
        }

        .reports-stat {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px 18px 14px;
          transition: all 0.25s;
          cursor: pointer;
          animation: fadeUp 0.4s ease both;
        }

        .reports-stat:hover {
          background: var(--bg-elevated);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
        }

        .reports-stat-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .reports-stat-label {
          font-size: 10.5px;
          font-weight: 500;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.7px;
        }

        .reports-stat-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .reports-stat-icon svg {
          width: 15px;
          height: 15px;
        }

        .reports-stat-value {
          font-family: "Outfit", sans-serif;
          font-size: clamp(20px, 1.6vw, 26px);
          font-weight: 800;
          letter-spacing: -0.2px;
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1, "lnum" 1;
          color: var(--text-primary);
          line-height: 1.1;
          max-width: 100%;
          white-space: normal;
          overflow-wrap: anywhere;
          display: block;
        }

        .reports-stat-sub {
          font-size: 10.5px;
          color: var(--text-muted);
        }

        .reports-bottom-grid,
        .reports-daily-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .reports-panel {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          animation: fadeUp 0.4s ease both;
        }

        .reports-panel-title {
          font-family: "Outfit", sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-primary);
          padding: 16px 18px 14px;
          border-bottom: 1px solid var(--border);
          letter-spacing: -0.2px;
        }

        .reports-panel-sub {
          font-size: 11.5px;
          color: var(--text-muted);
          margin: 12px 18px 0;
        }

        .reports-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--border);
          transition: background 0.15s;
        }

        .reports-row:last-child {
          border-bottom: none;
        }

        .reports-row:hover {
          background: var(--bg-glass);
        }

        .reports-row-label {
          font-size: 13px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .reports-row-label.is-strong {
          color: var(--text-primary);
          font-weight: 600;
        }

        .reports-row-value {
          font-family: "Outfit", sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1, "lnum" 1;
        }

        .reports-dot {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
        }

        .reports-table-wrap {
          width: 100%;
          overflow-x: auto;
        }

        .reports-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 620px;
        }

        .reports-table--monthly-summary {
          min-width: 1100px;
        }

        .reports-table th {
          text-align: left;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          font-weight: 600;
          padding: 12px 18px;
          border-bottom: 1px solid var(--border);
        }

        .reports-table th.reports-cell-right {
          text-align: right;
        }

        .reports-table td {
          padding: 14px 18px;
          font-size: 15px;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
        }

        .reports-table tbody tr:last-child td {
          border-bottom: none;
        }

        .reports-table tbody tr {
          transition: background 0.15s;
        }

        .reports-table tbody tr:hover {
          background: var(--bg-glass);
        }

        .reports-cell-right {
          text-align: right;
        }

        .reports-cell-strong {
          color: var(--text-primary);
          font-weight: 600;
        }

        .reports-cell-muted {
          color: var(--text-muted);
          font-size: 14px;
        }

        .reports-table-total td {
          font-weight: 600;
          color: var(--text-primary);
        }

        .reports-amount {
          font-family: "Outfit", sans-serif;
          font-weight: 700;
        }

        .reports-status {
          font-size: 10px;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 20px;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .reports-tag {
          font-size: 10px;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 20px;
          background: var(--accent-dim);
          color: var(--accent);
          white-space: nowrap;
        }

        .reports-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .reports-staff-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--border);
          transition: background 0.15s;
        }

        .reports-staff-row:last-child {
          border-bottom: none;
        }

        .reports-staff-row:hover {
          background: var(--bg-glass);
        }

        .reports-staff-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
        }

        .reports-staff-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .reports-check {
          width: 16px;
          height: 16px;
          accent-color: var(--accent);
        }

        .reports-staff-amount {
          min-width: 90px;
          text-align: right;
          font-family: "Outfit", sans-serif;
          font-weight: 700;
          color: var(--text-primary);
        }

        .reports-staff-amount.is-muted {
          color: var(--text-muted);
        }

        .reports-expense-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          border-bottom: 1px solid var(--border);
        }

        .reports-expense-row:last-child {
          border-bottom: none;
        }

        .reports-expense-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
        }

        .reports-expense-type {
          flex: 1;
          min-width: 0;
        }

        .reports-expense-amount {
          width: 120px;
        }

        .reports-expense-remove {
          padding: 6px 10px;
          font-size: 11px;
        }

        .reports-daily-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(320px, 0.62fr);
          gap: 16px;
          align-items: start;
        }

        .reports-daily-sidebar {
          position: sticky;
          top: 16px;
        }

        .daily-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }

        .daily-card-head {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 16px 18px 14px;
          border-bottom: 1px solid var(--border);
        }

        .daily-card-head h3 {
          font-family: "Outfit", sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.2px;
        }

        .daily-accent {
          width: 4px;
          height: 20px;
          border-radius: 999px;
          flex-shrink: 0;
        }

        .daily-accent-purple {
          background: var(--violet);
        }

        .daily-accent-teal {
          background: var(--accent);
        }

        .daily-accent-red {
          background: var(--red);
        }

        .daily-accent-amber {
          background: var(--amber);
        }

        .daily-card-status {
          margin: 10px 18px 0;
          font-size: 11.5px;
        }

        .daily-card-body {
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .daily-empty {
          color: var(--text-muted);
          font-size: 13px;
          padding: 2px 2px 8px;
        }

        .daily-person-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border: 1px solid var(--border);
          background: color-mix(in srgb, var(--bg-base) 88%, transparent);
          border-radius: 12px;
          transition: all 0.2s;
        }

        .daily-person-row.is-active {
          background: color-mix(in srgb, var(--bg-elevated) 72%, var(--bg-base) 28%);
          border-color: color-mix(in srgb, var(--accent) 22%, var(--border) 78%);
        }

        .daily-check {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 6px;
          border: 2px solid var(--border-bright);
          background: transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.18s;
          flex-shrink: 0;
        }

        .daily-check:hover {
          border-color: var(--accent);
        }

        .daily-check:checked {
          border-color: var(--accent);
          background: var(--accent);
        }

        .daily-check:checked::after {
          content: "";
          width: 8px;
          height: 5px;
          border-left: 2px solid #04121b;
          border-bottom: 2px solid #04121b;
          transform: rotate(-45deg) translateY(-1px);
        }

        .daily-check:disabled {
          opacity: 0.75;
          cursor: not-allowed;
        }

        .daily-avatar {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          font-size: 12px;
          font-weight: 700;
          border: 1px solid var(--border);
          flex-shrink: 0;
        }

        .daily-name {
          flex: 1;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .daily-ot-wrap {
          position: relative;
          width: 112px;
          flex-shrink: 0;
        }

        .daily-ot-prefix {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          pointer-events: none;
        }

        .daily-ot-input {
          width: 100%;
          height: 40px;
          padding: 0 10px 0 34px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-base);
          color: var(--text-secondary);
          font-size: 13px;
          outline: none;
        }

        .daily-ot-input:focus {
          border-color: var(--accent);
        }

        .daily-amount {
          min-width: 106px;
          text-align: right;
          font-family: "Outfit", sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
          flex-shrink: 0;
        }

        .daily-amount.is-muted {
          color: var(--text-muted);
        }

        .daily-card-foot {
          padding: 14px 18px;
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .daily-card-foot-label {
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 600;
        }

        .daily-card-foot-value {
          font-family: "Outfit", sans-serif;
          font-size: 15px;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .daily-card-foot-value.teal {
          color: var(--accent);
        }

        .daily-card-foot-value.purple {
          color: var(--violet);
        }

        .daily-card-foot-value.red {
          color: var(--red);
        }

        .daily-expense-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 160px 40px;
          gap: 10px;
          align-items: center;
        }

        .daily-remove-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid color-mix(in srgb, var(--red) 36%, transparent);
          background: color-mix(in srgb, var(--red) 14%, transparent);
          color: var(--red);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .daily-remove-btn:hover {
          background: color-mix(in srgb, var(--red) 20%, transparent);
        }

        .daily-add-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 40px;
          border-radius: 11px;
          border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
          background: color-mix(in srgb, var(--accent) 12%, transparent);
          color: var(--accent);
          padding: 0 14px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.2s;
        }

        .daily-add-btn:hover {
          background: color-mix(in srgb, var(--accent) 17%, transparent);
        }

        .daily-summary-rows {
          margin-top: 6px;
          display: flex;
          flex-direction: column;
        }

        .daily-summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 0;
          border-bottom: 1px solid var(--border);
        }

        .daily-summary-row:last-child {
          border-bottom: none;
        }

        .daily-summary-label {
          font-size: 13px;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .daily-summary-label.indent {
          padding-left: 10px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .daily-summary-value {
          font-family: "Outfit", sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }

        .daily-summary-value.teal {
          color: var(--accent);
        }

        .daily-summary-value.purple {
          color: var(--violet);
        }

        .daily-summary-value.red {
          color: var(--red);
        }

        .daily-summary-value.amber {
          color: var(--amber);
        }

        .daily-summary-value.green {
          color: var(--green);
        }

        .daily-onhand-hero {
          margin-top: 12px;
          border-radius: 12px;
          padding: 14px 16px;
          border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          background: color-mix(in srgb, var(--accent) 11%, transparent);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .daily-onhand-hero.negative {
          border-color: color-mix(in srgb, var(--red) 35%, transparent);
          background: color-mix(in srgb, var(--red) 10%, transparent);
        }

        .daily-onhand-label {
          color: var(--accent);
          font-size: 13px;
          font-weight: 700;
        }

        .daily-onhand-hero.negative .daily-onhand-label {
          color: var(--red);
        }

        .daily-onhand-value {
          color: var(--accent);
          font-family: "Outfit", sans-serif;
          font-size: 35px;
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .daily-onhand-hero.negative .daily-onhand-value {
          color: var(--red);
        }

        .daily-save-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .daily-save-btn {
          width: 100%;
          height: 60px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(
            135deg,
            var(--accent),
            color-mix(in srgb, var(--accent) 82%, #35f7d9 18%)
          );
          color: #031019;
          font-family: "Outfit", sans-serif;
          font-size: 17px;
          font-weight: 800;
          letter-spacing: -0.3px;
          cursor: pointer;
          transition: transform 0.18s ease, filter 0.18s ease;
        }

        .daily-save-btn:hover {
          filter: brightness(1.05);
          transform: translateY(-1px);
        }

        .daily-save-btn:disabled {
          opacity: 0.84;
          cursor: wait;
          transform: none;
        }

        .daily-save-status {
          min-height: 16px;
          font-size: 12px;
          color: var(--text-muted);
          text-align: center;
        }

        .daily-save-status.is-saved {
          color: var(--accent);
        }

        .daily-save-status.is-error {
          color: var(--red);
        }

        .is-teal {
          background: var(--accent-dim);
          color: var(--accent);
        }

        .is-purple {
          background: rgba(139, 92, 246, 0.12);
          color: var(--violet);
        }

        .is-orange {
          background: rgba(245, 158, 11, 0.12);
          color: var(--amber);
        }

        .is-green {
          background: rgba(34, 211, 160, 0.12);
          color: var(--green);
        }

        .is-red {
          background: rgba(244, 63, 94, 0.12);
          color: var(--red);
        }

        .text-teal { color: var(--accent); }
        .text-purple { color: var(--violet); }
        .text-orange { color: var(--amber); }
        .text-green { color: var(--green); }
        .text-red { color: var(--red); }
        .text-muted { color: var(--text-muted); }

        .reports-status.is-success {
          background: rgba(34, 211, 160, 0.12);
          color: var(--green);
        }

        .reports-status.is-warning {
          background: rgba(245, 158, 11, 0.12);
          color: var(--amber);
        }

        .reports-status.is-danger {
          background: rgba(244, 63, 94, 0.12);
          color: var(--red);
        }

        .reports-tag.is-accent {
          background: var(--accent-dim);
          color: var(--accent);
        }

        .fade-slide {
          animation: fadeUp 0.4s ease both;
        }

        .delay-1 { animation-delay: 0.05s; }
        .delay-2 { animation-delay: 0.1s; }
        .delay-3 { animation-delay: 0.15s; }
        .delay-4 { animation-delay: 0.2s; }
        .delay-5 { animation-delay: 0.25s; }
        .delay-6 { animation-delay: 0.3s; }

        @media (max-width: 1100px) {
          .reports-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .reports-bottom-grid,
          .reports-daily-grid {
            grid-template-columns: 1fr;
          }
          .reports-daily-layout {
            grid-template-columns: 1fr;
          }
          .reports-daily-sidebar {
            position: static;
          }
        }

        @media (max-width: 720px) {
          .reports-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .reports-header-actions {
            width: 100%;
            justify-content: flex-end;
          }
          .reports-grid {
            grid-template-columns: 1fr;
          }
          .reports-stats-grid {
            grid-template-columns: 1fr;
          }
          .daily-expense-row {
            grid-template-columns: 1fr 1fr 36px;
          }
          .daily-person-row {
            gap: 10px;
            padding: 10px;
          }
          .daily-name {
            font-size: 14px;
          }
          .daily-ot-wrap {
            width: 90px;
          }
          .daily-amount {
            min-width: 86px;
            font-size: 13px;
          }
          .daily-onhand-value {
            font-size: 28px;
          }
          .daily-save-btn {
            height: 54px;
            font-size: 16px;
          }
        }

        @media (max-width: 560px) {
          .reports-header-actions {
            width: 100%;
            flex-wrap: wrap;
            justify-content: stretch;
          }

          .reports-header-actions > * {
            width: 100%;
          }

          .reports-header-actions .btn,
          .reports-header-actions .reports-export-trigger {
            width: 100%;
            justify-content: center;
          }

          .reports-income,
          .reports-card {
            padding: 14px;
          }

          .daily-person-row {
            flex-wrap: wrap;
            align-items: flex-start;
          }

          .daily-name {
            width: 100%;
            white-space: normal;
          }

          .daily-ot-wrap {
            width: 100%;
            max-width: 160px;
          }

          .daily-amount {
            min-width: 0;
            width: auto;
            text-align: left;
          }

          .daily-expense-row {
            grid-template-columns: 1fr;
          }

          .daily-remove-btn {
            justify-self: end;
          }

          .daily-onhand-hero {
            flex-direction: column;
            align-items: flex-start;
          }
        }

      `}),e.jsxs("div",{className:"reports-page",children:[e.jsxs("div",{className:"reports-header",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"reports-title",children:"Reports & Analytics"}),e.jsx("p",{className:"reports-subtitle",children:"View clinic performance and generate reports"})]}),e.jsx("div",{className:"reports-header-actions",children:e.jsxs("details",{className:"reports-export",children:[e.jsxs("summary",{className:"btn btn-primary reports-export-trigger",children:[e.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M12 3v12m0 0l4-4m-4 4l-4-4M5 21h14",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),"Export Report"]}),e.jsxs("div",{className:"reports-export-menu",children:[e.jsxs("button",{type:"button",className:"reports-export-item",onClick:l==="daily"?qt:Ft,children:[e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M14 2v6h6",stroke:"currentColor",strokeWidth:"2"})]}),"Export as PDF"]}),e.jsxs("button",{type:"button",className:"reports-export-item",onClick:l==="daily"?Qt:It,children:[e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M3 10h18M9 4v16M15 4v16",stroke:"currentColor",strokeWidth:"2"})]}),"Export as CSV"]})]})]})})]}),e.jsxs("section",{className:"reports-income fade-slide",children:[e.jsxs("div",{children:[e.jsx("div",{className:"reports-income-label",children:Bt}),e.jsxs("div",{className:"reports-income-value",children:["₱",Gt.toLocaleString()]}),e.jsx("div",{className:"reports-income-date",children:Wt})]}),e.jsx("div",{className:"reports-income-icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9",stroke:"white",strokeWidth:"2"}),e.jsx("path",{d:"M12 6v12M9 9h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3H15",stroke:"white",strokeWidth:"2",strokeLinecap:"round"})]})})]}),e.jsxs("section",{className:"reports-card reports-settings fade-slide delay-1",children:[e.jsx("div",{className:"reports-settings-title",children:"Report Settings"}),e.jsxs("div",{className:"reports-grid",children:[e.jsxs("div",{className:"reports-field",children:[e.jsx("label",{className:"reports-label",htmlFor:"reportType",children:"Report Type"}),e.jsxs(ft,{value:l,onValueChange:kt,children:[e.jsx(yt,{id:"reportType",className:"reports-control",children:e.jsx(vt,{placeholder:"Select report type"})}),e.jsxs(bt,{children:[e.jsx(z,{value:"overview",children:"Overview"}),e.jsx(z,{value:"daily",children:"Daily Report"}),e.jsx(z,{value:"dentist",children:"Dentist Commission Report"}),e.jsx(z,{value:"monthly",children:"Monthly Net Profit Report"}),e.jsx(z,{value:"patients",children:"Patient Report"}),e.jsx(z,{value:"appointments",children:"Appointment Report"}),e.jsx(z,{value:"financial",children:"Financial Report"})]})]})]}),e.jsxs("div",{className:"reports-field reports-field--date",children:[e.jsx("label",{className:"reports-label",htmlFor:"reportDate",children:"Date"}),l==="monthly"?e.jsxs("div",{id:"reportDate",className:"reports-control reports-month-picker",role:"group","aria-label":"Select month and year",onClick:()=>Pt(t=>t+1),children:[e.jsx(sr,{value:W,onChange:t=>tt(new Date(t.getFullYear(),t.getMonth(),1)),minYear:1900,maxYear:new Date().getFullYear(),openSignal:Dt,defaultOpenMode:"month"}),e.jsx("span",{className:"reports-month-icon","aria-hidden":"true",children:e.jsx(nr,{})})]}):l==="daily"?e.jsx(jt,{id:"reportDate",value:g,onChange:Lt}):e.jsx(jt,{id:"reportDate",value:l==="patients"&&rt?"":$(W,"yyyy-MM-dd"),onChange:t=>{if(!t){l==="patients"&&at(!0);return}at(!1),tt(new Date(t))}})]})]}),l==="dentist"&&e.jsxs("div",{className:"reports-grid reports-grid--secondary",children:[e.jsxs("div",{className:"reports-field",children:[e.jsx("label",{className:"reports-label",htmlFor:"dentistSelect",children:"Select Dentist"}),e.jsxs(ft,{typeahead:!0,value:v,onValueChange:$t,children:[e.jsx(yt,{id:"dentistSelect",className:"reports-control",children:e.jsx(vt,{placeholder:"All Dentists"})}),e.jsxs(bt,{children:[e.jsx(z,{value:"all",children:"All Dentists"}),b.map(t=>e.jsx(z,{value:t.id.toString(),searchText:t.name,children:t.name},t.id))]})]})]}),v!=="all"&&null]})]}),l==="overview"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"reports-stats-grid",children:[e.jsxs("div",{className:"reports-stat fade-slide delay-2",children:[e.jsxs("div",{className:"reports-stat-top",children:[e.jsx("span",{className:"reports-stat-label",children:"Total Patients"}),e.jsx("div",{className:"reports-stat-icon is-teal",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"9",cy:"7",r:"4",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("path",{d:"M16 3.13a4 4 0 010 7.75",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("path",{d:"M21 21v-2a4 4 0 00-3-3.85",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})})]}),e.jsx("div",{className:"reports-stat-value",children:w.length}),e.jsx("div",{className:"reports-stat-sub",children:"All time"})]}),e.jsxs("div",{className:"reports-stat fade-slide delay-3",children:[e.jsxs("div",{className:"reports-stat-top",children:[e.jsx("span",{className:"reports-stat-label",children:"Appointments"}),e.jsx("div",{className:"reports-stat-icon is-teal",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",stroke:"currentColor",strokeWidth:"2"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10",stroke:"currentColor",strokeWidth:"2"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})})]}),e.jsx("div",{className:"reports-stat-value",children:S.length}),e.jsx("div",{className:"reports-stat-sub",children:"Selected range"})]}),e.jsxs("div",{className:"reports-stat fade-slide delay-4",children:[e.jsxs("div",{className:"reports-stat-top",children:[e.jsx("span",{className:"reports-stat-label",children:"Revenue"}),e.jsx("div",{className:"reports-stat-icon is-purple",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M12 6v12M9 9h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3H15",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})})]}),e.jsxs("div",{className:"reports-stat-value",children:["₱",G.toLocaleString()]}),e.jsx("div",{className:"reports-stat-sub",children:"Net total"})]}),e.jsxs("div",{className:"reports-stat fade-slide delay-5",children:[e.jsxs("div",{className:"reports-stat-top",children:[e.jsx("span",{className:"reports-stat-label",children:"Treatments"}),e.jsx("div",{className:"reports-stat-icon is-orange",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("polyline",{points:"22 12 18 12 15 21 9 3 6 12 2 12",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),e.jsx("div",{className:"reports-stat-value",children:D.length}),e.jsx("div",{className:"reports-stat-sub",children:"Records"})]}),e.jsxs("div",{className:"reports-stat fade-slide delay-6",children:[e.jsxs("div",{className:"reports-stat-top",children:[e.jsx("span",{className:"reports-stat-label",children:"Month Gross"}),e.jsx("div",{className:"reports-stat-icon is-green",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M3 3v18h18",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("path",{d:"M7 16l4-4 4 4 4-6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})})]}),e.jsxs("div",{className:"reports-stat-value",children:["₱",zt.toLocaleString()]}),e.jsx("div",{className:"reports-stat-sub",children:$(new Date,"MMMM yyyy")})]})]}),e.jsxs("div",{className:"reports-bottom-grid fade-slide delay-3",children:[e.jsxs("section",{className:"reports-panel",children:[e.jsx("div",{className:"reports-panel-title",children:"Appointment Statistics"}),e.jsxs("div",{className:"reports-row",children:[e.jsx("span",{className:"reports-row-label is-strong",children:"Total Appointments"}),e.jsx("span",{className:"reports-row-value",children:S.length})]}),e.jsxs("div",{className:"reports-row",children:[e.jsxs("span",{className:"reports-row-label",children:[e.jsx("span",{className:"reports-dot is-teal",children:De}),"Completed"]}),e.jsx("span",{className:"reports-row-value text-teal",children:De})]}),e.jsxs("div",{className:"reports-row",children:[e.jsxs("span",{className:"reports-row-label",children:[e.jsx("span",{className:"reports-dot is-orange",children:S.filter(t=>t.status==="scheduled").length}),"Scheduled"]}),e.jsx("span",{className:"reports-row-value text-orange",children:S.filter(t=>t.status==="scheduled").length})]}),e.jsxs("div",{className:"reports-row",children:[e.jsxs("span",{className:"reports-row-label",children:[e.jsx("span",{className:"reports-dot is-red",children:S.filter(t=>t.status==="cancelled").length}),"Cancelled"]}),e.jsx("span",{className:"reports-row-value text-red",children:S.filter(t=>t.status==="cancelled").length})]})]}),e.jsxs("section",{className:"reports-panel",children:[e.jsx("div",{className:"reports-panel-title",children:"Financial Summary"}),e.jsxs("div",{className:"reports-row",children:[e.jsx("span",{className:"reports-row-label",children:"Total Income"}),e.jsxs("span",{className:"reports-row-value text-teal",children:["₱",x.reduce((t,r)=>t+r.income+r.others,0).toLocaleString()]})]}),e.jsxs("div",{className:"reports-row",children:[e.jsx("span",{className:"reports-row-label",children:"Net Revenue"}),e.jsxs("span",{className:"reports-row-value text-teal",children:["₱",G.toLocaleString()]})]}),e.jsxs("div",{className:"reports-row",children:[e.jsx("span",{className:"reports-row-label",children:"Total Penalties"}),e.jsxs("span",{className:"reports-row-value text-red",children:["₱",x.reduce((t,r)=>t+r.penalty,0).toLocaleString()]})]}),e.jsxs("div",{className:"reports-row",children:[e.jsx("span",{className:"reports-row-label",children:"Average Transaction"}),e.jsxs("span",{className:"reports-row-value text-muted",children:["₱",x.length>0?Math.round(G/x.length).toLocaleString():0]})]})]})]})]}),l==="patients"&&e.jsxs("section",{className:"reports-panel fade-slide delay-2",children:[e.jsx("div",{className:"reports-panel-title",children:"Patient Report"}),e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Contact"}),e.jsx("th",{className:"reports-cell-right",children:"Visits"}),e.jsx("th",{className:"reports-cell-right",children:"Records"}),e.jsx("th",{className:"reports-cell-right",children:"Total Spent"})]})}),e.jsxs("tbody",{children:[Ye.map(t=>{const r=E.filter(s=>s.patientId===t.id),o=T.filter(s=>s.patientId===t.id).reduce((s,i)=>s+i.income+i.others-i.penalty,0);return e.jsxs("tr",{children:[e.jsxs("td",{className:"reports-cell-strong",children:[t.firstName," ",t.lastName]}),e.jsx("td",{children:t.contactNo}),e.jsx("td",{className:"reports-cell-right",children:r.length}),e.jsx("td",{className:"reports-cell-right",children:D.filter(s=>s.patientId===t.id).length}),e.jsxs("td",{className:"reports-cell-right reports-cell-strong reports-amount",children:["₱",o.toLocaleString()]})]},t.id)}),Ye.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:5,className:"reports-cell-muted",children:Ue?"No patients found.":"No patients were created on the selected date."})})]})]})})]}),l==="monthly"&&e.jsxs("div",{className:"reports-stack fade-slide delay-2",children:[e.jsxs("section",{className:"reports-panel",children:[e.jsx("div",{className:"reports-panel-title",children:"Monthly Net Profit Summary"}),e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table reports-table--monthly-summary",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Days Recorded"}),e.jsx("th",{className:"reports-cell-right",children:"Gross Sales"}),e.jsx("th",{className:"reports-cell-right",children:"GCash"}),e.jsx("th",{className:"reports-cell-right",children:"Dentist Payouts"}),e.jsx("th",{className:"reports-cell-right",children:"Staff Pay"}),e.jsx("th",{className:"reports-cell-right",children:"Expenses"}),e.jsx("th",{className:"reports-cell-right",children:"Balance"}),e.jsx("th",{className:"reports-cell-right",children:"Total Expenses"}),e.jsx("th",{className:"reports-cell-right",children:"Net Profit"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{className:"reports-cell-strong",children:m.count}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",m.gross.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",m.gcash.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-purple",children:["₱",m.dentistPayouts.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",m.staffPay.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",m.otherExpenses.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",m.balance.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",m.totalExpenses.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",m.netProfit.toLocaleString()]})]})})]})})]}),e.jsxs("section",{className:"reports-panel",children:[e.jsx("div",{className:"reports-panel-title",children:"Daily Net Profit Breakdown"}),Z.length===0?e.jsx("div",{className:"reports-panel-sub",children:"No payments recorded for this month"}):e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Date"}),e.jsx("th",{className:"reports-cell-right",children:"Gross"}),e.jsx("th",{className:"reports-cell-right",children:"GCash"}),e.jsx("th",{className:"reports-cell-right",children:"Dentist Payouts"}),e.jsx("th",{className:"reports-cell-right",children:"Staff Pay"}),e.jsx("th",{className:"reports-cell-right",children:"Expenses"}),e.jsx("th",{className:"reports-cell-right",children:"Balance"}),e.jsx("th",{className:"reports-cell-right",children:"Net Profit"})]})}),e.jsxs("tbody",{children:[Z.map(t=>e.jsxs("tr",{children:[e.jsx("td",{className:"reports-cell-strong",children:new Date(t.date).toLocaleDateString()}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.gross.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",t.gcash.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-purple",children:["₱",t.dentistPayouts.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",t.staffPay.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",t.otherExpenses.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.balance.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",t.netProfit.toLocaleString()]})]},t.date)),e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{children:"TOTAL"}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",m.gross.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",m.gcash.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-purple",children:["₱",m.dentistPayouts.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",m.staffPay.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",m.otherExpenses.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",m.balance.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",m.netProfit.toLocaleString()]})]})]})]})})]})]}),l==="appointments"&&e.jsxs("section",{className:"reports-panel fade-slide delay-2",children:[e.jsx("div",{className:"reports-panel-title",children:"Appointment Report"}),e.jsxs("div",{className:"reports-panel-sub",children:["Showing ",S.length," appointments for the selected period"]}),e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Date"}),e.jsx("th",{children:"Time"}),e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Purpose"}),e.jsx("th",{children:"Status"})]})}),e.jsx("tbody",{children:S.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:new Date(t.appointmentDate).toLocaleDateString()}),e.jsx("td",{children:t.appointmentTime}),e.jsx("td",{className:"reports-cell-strong",children:t.patientName}),e.jsx("td",{children:t.purpose}),e.jsx("td",{children:e.jsx("span",{className:`reports-status ${t.status==="completed"?"is-success":t.status==="scheduled"?"is-warning":"is-danger"}`,children:t.status})})]},t.id))})]})})]}),l==="financial"&&e.jsxs("section",{className:"reports-panel fade-slide delay-2",children:[e.jsx("div",{className:"reports-panel-title",children:"Financial Report"}),e.jsxs("div",{className:"reports-panel-sub",children:["Showing ",x.length," payment records for the selected period"]}),e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Date"}),e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Procedure"}),e.jsx("th",{className:"reports-cell-right",children:"Income"}),e.jsx("th",{className:"reports-cell-right",children:"Others"}),e.jsx("th",{className:"reports-cell-right",children:"Penalty"}),e.jsx("th",{className:"reports-cell-right",children:"Total"})]})}),e.jsxs("tbody",{children:[x.map(t=>{const r=t.income+t.others-t.penalty;return e.jsxs("tr",{children:[e.jsx("td",{children:new Date(t.serviceDate).toLocaleDateString()}),e.jsx("td",{className:"reports-cell-strong",children:t.patientName}),e.jsx("td",{children:t.procedureType}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.income.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",t.others.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",t.penalty.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",r.toLocaleString()]})]},t.id)}),e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{colSpan:3,children:"TOTAL"}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",x.reduce((t,r)=>t+r.income,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-teal",children:["₱",x.reduce((t,r)=>t+r.others,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-red",children:["₱",x.reduce((t,r)=>t+r.penalty,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",G.toLocaleString()]})]})]})]})})]}),l==="dentist"&&e.jsxs("section",{className:"reports-panel fade-slide delay-2",children:[e.jsx("div",{className:"reports-panel-title",children:"Dentist Commission Report"}),e.jsxs("div",{className:"reports-panel-sub",children:["Showing ",x.length," payment records for the selected period"]}),v==="all"?e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Dentist"}),e.jsx("th",{className:"reports-cell-right",children:"Total Commission"}),e.jsx("th",{className:"reports-cell-right",children:"Basic Pay"}),e.jsx("th",{className:"reports-cell-right",children:"OT"}),e.jsx("th",{className:"reports-cell-right",children:"Grand Total"})]})}),e.jsxs("tbody",{children:[_.map(t=>e.jsxs("tr",{children:[e.jsx("td",{className:"reports-cell-strong",children:t.dentistName}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",t.totalEarnings.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.basicPay.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.overtime.toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",t.grandTotal.toLocaleString()]})]},t.dentistId)),e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{children:"OVERALL TOTAL"}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",_.reduce((t,r)=>t+r.totalEarnings,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",_.reduce((t,r)=>t+r.basicPay,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",_.reduce((t,r)=>t+r.overtime,0).toLocaleString()]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",_.reduce((t,r)=>t+r.grandTotal,0).toLocaleString()]})]})]})]})}):e.jsx("div",{className:"reports-table-wrap",children:e.jsxs("table",{className:"reports-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"No"}),e.jsx("th",{children:"Patient"}),e.jsx("th",{children:"Procedure"}),e.jsx("th",{className:"reports-cell-right",children:"Income"}),e.jsx("th",{className:"reports-cell-right",children:"Others"}),e.jsx("th",{className:"reports-cell-right",children:"Penalty"}),e.jsx("th",{className:"reports-cell-right",children:"%Age"}),e.jsx("th",{className:"reports-cell-right",children:"Total Commission"}),e.jsx("th",{children:"Remarks"})]})}),e.jsxs("tbody",{children:[x.map((t,r)=>e.jsxs("tr",{children:[e.jsx("td",{children:r+1}),e.jsx("td",{className:"reports-cell-strong",children:t.patientName}),e.jsx("td",{children:e.jsx("span",{className:"reports-tag",children:t.procedureType})}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",t.income.toLocaleString()]}),e.jsx("td",{className:"reports-cell-right reports-amount text-teal",children:t.others>0&&e.jsxs(e.Fragment,{children:["₱",t.others.toLocaleString()]})}),e.jsx("td",{className:"reports-cell-right reports-amount text-red",children:t.penalty>0&&e.jsxs(e.Fragment,{children:["₱",t.penalty.toLocaleString()]})}),e.jsxs("td",{className:"reports-cell-right",children:[t.commissionPercentage,"%"]}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",t.totalCommission.toLocaleString()]}),e.jsxs("td",{children:[t.paymentMethod==="gcash"&&e.jsx("span",{className:"reports-tag is-accent",children:"GCASH"}),t.remarks&&t.paymentMethod!=="gcash"&&e.jsx("span",{className:"reports-cell-muted",children:t.remarks})]})]},t.id)),e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{colSpan:3,children:"TOTAL"}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",se.toLocaleString()]}),e.jsx("td",{className:"reports-cell-right reports-amount text-teal",children:X>0&&e.jsxs(e.Fragment,{children:["₱",X.toLocaleString()]})}),e.jsx("td",{className:"reports-cell-right reports-amount text-red",children:J>0&&e.jsxs(e.Fragment,{children:["₱",J.toLocaleString()]})}),e.jsx("td",{}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",oe.toLocaleString()]}),e.jsx("td",{})]}),e.jsxs("tr",{children:[e.jsx("td",{colSpan:7,className:"reports-cell-muted",children:"BASIC PAY"}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",ne.toLocaleString()]}),e.jsx("td",{})]}),e.jsxs("tr",{children:[e.jsx("td",{colSpan:7,className:"reports-cell-muted",children:"OT"}),e.jsxs("td",{className:"reports-cell-right reports-amount",children:["₱",ie.toLocaleString()]}),e.jsx("td",{})]}),e.jsxs("tr",{className:"reports-table-total",children:[e.jsx("td",{colSpan:7,children:"GRAND TOTAL"}),e.jsxs("td",{className:"reports-cell-right reports-amount text-green",children:["₱",Ke.toLocaleString()]}),e.jsx("td",{})]})]})]})})]}),l==="daily"&&e.jsx("div",{className:"reports-stack fade-slide delay-2",children:e.jsxs("div",{className:"reports-daily-layout",children:[e.jsxs("div",{className:"reports-stack",children:[e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-purple"}),e.jsx("h3",{children:"Dentist Payouts"})]}),e.jsxs("div",{className:"daily-card-body",children:[b.length===0&&e.jsx("div",{className:"daily-empty",children:"No active dentists available."}),Xe.map(t=>{const r=t.present;return e.jsxs("div",{className:`daily-person-row ${r?"is-active":""}`,children:[e.jsx("input",{id:`dentist-${t.id}`,type:"checkbox",className:"daily-check",checked:r,disabled:t.autoPresent,title:t.autoPresent?"Automatically marked present due to completed procedures":"Mark present",onChange:a=>Ut(t.id,a.target.checked)}),e.jsx("span",{className:"daily-avatar",style:{background:xt(t.id),opacity:r?1:.45},children:ht(t.name)}),e.jsx("span",{className:"daily-name",children:t.name}),e.jsxs("div",{className:"daily-ot-wrap",children:[e.jsx("span",{className:"daily-ot-prefix",children:"OT"}),e.jsx("input",{type:"number",min:"0",className:"daily-ot-input",value:me[t.id]||"",onChange:a=>{const o=a.target.value;xe(i=>({...i,[t.id]:o})),$(W,"yyyy-MM-dd")===g&&Ae(i=>({...i,[t.id.toString()]:o}))},placeholder:"0",disabled:!r})]}),e.jsx("span",{className:`daily-amount ${r?"":"is-muted"}`,children:A(t.total)})]},t.id)})]}),e.jsxs("div",{className:"daily-card-foot",children:[e.jsx("span",{className:"daily-card-foot-label",children:"Total Dentist Payouts"}),e.jsx("span",{className:"daily-card-foot-value purple",children:A(Pe)})]})]}),e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-teal"}),e.jsx("h3",{children:"Staff Attendance"})]}),e.jsxs("div",{className:"daily-card-body",children:[R.length===0&&e.jsx("div",{className:"daily-empty",children:"No active staff available."}),R.map(t=>{const r=parseFloat(q[t.id]||"0")||0,a=ge[t.id]||!1,o=a?t.dailyPay+r:0;return e.jsxs("div",{className:`daily-person-row ${a?"is-active":""}`,children:[e.jsx("input",{id:`staff-${t.id}`,type:"checkbox",className:"daily-check",checked:a,onChange:s=>Ht(t.id,s.target.checked)}),e.jsx("span",{className:"daily-avatar",style:{background:xt(t.id),opacity:a?1:.45},children:ht(t.name)}),e.jsx("span",{className:"daily-name",children:t.name}),e.jsxs("div",{className:"daily-ot-wrap",children:[e.jsx("span",{className:"daily-ot-prefix",children:"OT"}),e.jsx("input",{type:"number",min:"0",className:"daily-ot-input",value:q[t.id]||"",onChange:s=>{const i=s.target.value;Ce(p=>({...p,[t.id]:i}))},placeholder:"0",disabled:!a})]}),e.jsx("span",{className:`daily-amount ${a?"":"is-muted"}`,children:A(o)})]},t.id)})]}),e.jsxs("div",{className:"daily-card-foot",children:[e.jsx("span",{className:"daily-card-foot-label",children:"Total Staff Pay"}),e.jsx("span",{className:"daily-card-foot-value teal",children:A($e)})]})]}),e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-red"}),e.jsx("h3",{children:"Expenses"})]}),e.jsxs("div",{className:"daily-card-body",children:[H.length===0&&e.jsx("div",{className:"daily-empty",children:"No expenses yet. Add one below."}),H.map((t,r)=>e.jsxs("div",{className:"daily-expense-row",children:[e.jsx("input",{className:"reports-control",value:t.label,onChange:a=>ut(r,"label",a.target.value),placeholder:"Type"}),e.jsx("input",{type:"number",min:"0",className:"reports-control",value:t.amount,onChange:a=>ut(r,"amount",a.target.value),placeholder:"Amount"}),e.jsx("button",{type:"button",className:"daily-remove-btn",onClick:()=>Vt(r),"aria-label":"Remove expense",children:e.jsx(ir,{size:14})})]},`expense-${r}`))]}),e.jsxs("div",{className:"daily-card-foot",children:[e.jsxs("button",{type:"button",className:"daily-add-btn",onClick:Yt,children:[e.jsx(lr,{size:14}),"Add expense"]}),e.jsx("span",{className:"daily-card-foot-value red",children:A(Le)})]})]}),e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-amber"}),e.jsx("h3",{children:"Balance Due"})]}),e.jsx("div",{className:"daily-card-body",children:e.jsx("input",{type:"number",min:"0",className:"reports-control",value:Ne,onChange:t=>{Be(t.target.value)},placeholder:"Enter balance due..."})})]})]}),e.jsxs("div",{className:"reports-stack reports-daily-sidebar",children:[e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-teal"}),e.jsx("h3",{children:"Income Summary"})]}),e.jsx("div",{className:"daily-card-body",children:e.jsxs("div",{className:"daily-summary-rows",children:[e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label",children:"Gross"}),e.jsx("span",{className:"daily-summary-value",children:A(ee)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"GCash"}),e.jsx("span",{className:"daily-summary-value teal",children:A(le)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"Cash"}),e.jsx("span",{className:"daily-summary-value teal",children:A(Qe)})]})]})})]}),e.jsxs("section",{className:"daily-card",children:[e.jsxs("div",{className:"daily-card-head",children:[e.jsx("span",{className:"daily-accent daily-accent-amber"}),e.jsx("h3",{children:"On Hand"})]}),e.jsxs("div",{className:"daily-card-body",children:[e.jsxs("div",{className:"daily-summary-rows",children:[e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label",children:"Gross"}),e.jsx("span",{className:"daily-summary-value",children:A(ee)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"- GCash"}),e.jsx("span",{className:"daily-summary-value teal",children:te(le)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"- Dentist Payouts"}),e.jsx("span",{className:"daily-summary-value purple",children:te(Pe)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"- Staff Pay"}),e.jsx("span",{className:"daily-summary-value teal",children:te($e)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"- Expenses"}),e.jsx("span",{className:"daily-summary-value red",children:te(Le)})]}),e.jsxs("div",{className:"daily-summary-row",children:[e.jsx("span",{className:"daily-summary-label indent",children:"- Balance"}),e.jsx("span",{className:"daily-summary-value amber",children:te(Je)})]})]}),e.jsxs("div",{className:`daily-onhand-hero ${V<0?"negative":""}`,children:[e.jsx("span",{className:"daily-onhand-label",children:"On Hand"}),e.jsx("span",{className:"daily-onhand-value",children:V<0?te(V):A(V)})]})]})]}),e.jsxs("div",{className:"daily-save-wrap",children:[e.jsx("button",{type:"button",className:"daily-save-btn",onClick:()=>void Kt(),disabled:U==="saving",children:e.jsx(or,{loading:U==="saving",idleLabel:"Save Report",loadingLabel:"Saving Report..."})}),e.jsxs("div",{className:`daily-save-status ${U==="saved"?"is-saved":U==="error"?"is-error":""}`,children:[U==="saved"&&`Saved at ${Tt}`,U==="error"&&(Et||"Failed to save. Please try again."),U==="saving"&&"Saving to database..."]})]})]})]})})]})]})}export{Nr as ReportsPage};
