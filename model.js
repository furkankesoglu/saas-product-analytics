(function(root){
'use strict';
const months=Array.from({length:12},(_,i)=>`2026-${String(i+1).padStart(2,'0')}`);
const plans=['Starter','Pro','Business'];
const prices={Starter:19,Pro:49,Business:129};
const hash=(n,s=0)=>((Math.imul(n+1,2654435761)+Math.imul(s+17,1597334677))>>>0)%1000/1000;
const data=[];const acquisition=[];
for(let m=0;m<12;m++)for(let p=0;p<3;p++){
 const plan=plans[p],visitors=Math.round((2600+230*m)/(p+1)),signup=Math.floor(visitors*(.10+.012*p)),activated=Math.floor(signup*(.57+.025*p)),paid=Math.floor(activated*(.22+.035*p));
 acquisition.push({m,plan,visitors,signup,activated,paid,spend:Math.round(visitors*(.42+.3*p))});
 for(let j=0;j<paid;j++){const id=data.length;const history=Array(12).fill(0);let price=prices[plan];for(let k=m;k<12;k++){const age=k-m;if(age>0&&hash(id,k*11+3)<.035+.025*(2-p))break;if(age>0&&hash(id,k*7+9)<.08)price+=Math.round(prices[plan]*.2);else if(age>0&&hash(id,k*13+23)<.045)price=Math.max(prices[plan]*.6,price-Math.round(prices[plan]*.15));history[k]=price;}data.push({id,plan,start:m,history});}
}
const sum=(a,fn)=>a.reduce((s,x)=>s+fn(x),0);const ratio=(a,b)=>b?a/b:null;
function analyze({month=11,plan='All'}={}){
 if(!Number.isInteger(month)||month<0||month>11||!['All',...plans].includes(plan))throw Error('Invalid selection');
 const users=data.filter(x=>plan==='All'||x.plan===plan), acq=acquisition.filter(x=>plan==='All'||x.plan===plan);
 const series=Array.from({length:month+1},(_,m)=>{let opening=0,closing=0,newMRR=0,expansion=0,contraction=0,churnMRR=0,openingCustomers=0,active=0,lost=0,newCustomers=0;for(const u of users){const a=m?u.history[m-1]:0,b=u.history[m];opening+=a;closing+=b;if(a>0)openingCustomers++;if(b>0)active++;if(!a&&b){newMRR+=b;newCustomers++;}else if(a&&!b){churnMRR+=a;lost++;}else if(b>a)expansion+=b-a;else if(a>b)contraction+=a-b;}
 const f=acq.filter(x=>x.m===m);const funnel=['visitors','signup','activated','paid'].map(k=>sum(f,x=>x[k]));const spend=sum(f,x=>x.spend), arpa=ratio(closing,active), churn=ratio(lost,openingCustomers),cac=ratio(spend,newCustomers),ltv=churn>0&&arpa!==null?arpa*.8/churn:null;
 return {month:months[m],opening,closing,newMRR,expansion,contraction,churnMRR,openingCustomers,active,lost,newCustomers,arr:12*closing,churn,nrr:ratio(opening+expansion-contraction-churnMRR,opening),arpa,cac,ltv,ltvCAC:ltv!==null&&cac>0?ltv/cac:null,funnel,spend};});
 const cohorts=Array.from({length:month+1},(_,m)=>{const group=users.filter(x=>x.start===m);return {month:months[m],size:group.length,retention:Array.from({length:month-m+1},(_,age)=>ratio(group.filter(x=>x.history[m+age]>0).length,group.length))};});
 return {series,cohorts,current:series[month],month,plan};
}
const api={analyze,months,plans};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SaaSModel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
