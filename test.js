const assert=require('node:assert/strict');const {analyze,plans}=require('./model');let count=0;
for(const plan of ['All',...plans])for(let month=0;month<12;month++){
 const r=analyze({plan,month});assert.equal(r.series.length,month+1);assert.equal(r.cohorts.length,month+1);
 for(const x of r.series){assert(Math.abs(x.closing-(x.opening+x.newMRR+x.expansion-x.contraction-x.churnMRR))<1e-7);assert.equal(x.active,x.openingCustomers+x.newCustomers-x.lost);assert.equal(x.arr,12*x.closing);assert.equal(x.funnel[3],x.newCustomers);assert(x.funnel.every((v,i)=>i===0||v<=x.funnel[i-1]));assert(x.churn===null||(x.churn>=0&&x.churn<=1));assert(x.nrr===null||x.nrr>=0);}
 r.cohorts.forEach((c,i)=>{assert.equal(c.retention.length,month-i+1);assert.equal(c.retention[0],1);assert(c.retention.every((v,j)=>v>=0&&v<=1&&(!j||v<=c.retention[j-1])));});count++;
}
assert.deepEqual(analyze(),analyze());assert.equal(analyze({month:0}).current.churn,null);assert.equal(analyze({month:0}).current.ltv,null);assert.throws(()=>analyze({month:12}));assert.throws(()=>analyze({plan:'invalid'}));
for(let m=0;m<12;m++){const all=analyze({month:m}).current;const parts=plans.map(plan=>analyze({month:m,plan}).current);assert(Math.abs(all.closing-parts.reduce((s,x)=>s+x.closing,0))<1e-7);assert.equal(all.active,parts.reduce((s,x)=>s+x.active,0));}
console.log(`Passed ${count} month/plan scenarios, 5 edge checks, and 12 segment reconciliation checks.`);
