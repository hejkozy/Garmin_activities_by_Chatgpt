const byId=id=>document.getElementById(id);
const el=(tag,text)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;return a};
const fmt=(n,d=0)=> new Intl.NumberFormat('ko-KR',{maximumFractionDigits:d}).format(n);
const date=m=>m.slice(0,4)+'.'+m.slice(5);
const rows=await fetch('./months.json').then(r=>r.ok?r.json():[]).catch(()=>[]);
byId('months').hidden=rows.length===0;
byId('empty').hidden=rows.length>0;
if(rows.length){
 const meters=rows.reduce((s,a)=>s+a.meters,0),count=rows.reduce((s,a)=>s+a.count,0);
 byId('distance').textContent=fmt(meters/1000,1)+' km';
 byId('count').textContent=fmt(count)+'회';
 byId('range').textContent=rows.length===1?date(rows[0].month):date(rows[0].month)+' ~ '+date(rows.at(-1).month);
 const max=Math.max(1,...rows.map(a=>a.meters));
 const tbody=byId('months').querySelector('tbody');
 for(const a of [...rows].reverse()){
   const row=el('tr'); row.append(el('td',date(a.month)),el('td',fmt(a.count)+'회'),el('td',fmt(a.meters/1000,1)+' km'));tbody.append(row);
 }
 for(const a of rows.slice(-12)){
   const row=el('div');row.className='chartRow';
   const track=el('span');track.className='track';track.setAttribute('aria-hidden','true');
   const fill=el('span');fill.className='fill';fill.style.width=(a.meters/max*100).toFixed(1)+'%';track.append(fill);
   row.append(el('span',date(a.month)),track,el('strong',fmt(a.meters/1000,1)+' km'));byId('chart').append(row);
 }
}
