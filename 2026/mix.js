/* בוחר החלטה, סיבה ורגש משלושה אנשים שונים, בלי חזרות עד שנגמר המאגר */
function makeMixer(rand){
 rand=rand||Math.random;var used={a:{},b:{},f:{}};
 function sh(x){x=x.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(rand()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x}
 function triple(A,B,F,ok){
  for(var i=0;i<A.length;i++)for(var j=0;j<B.length;j++){if(A[i].s===B[j].s||ok&&!ok(A[i],B[j]))continue;
   for(var k=0;k<F.length;k++)if(F[k].s!==A[i].s&&F[k].s!==B[j].s)return{a:A[i],b:B[j],f:F[k]}}
  return null}
 function left(d,p){return d[p].filter(function(x){return!used[p][x.s]})}
 return{
  can:function(d){return!!triple(d.a,d.b,d.f)},
  draw:function(d){
   ['a','b','f'].forEach(function(p){if(!left(d,p).length)used[p]={}});
   var A=sh(left(d,'a')),B=sh(left(d,'b')),F=sh(left(d,'f')),all=sh(d.f);
   /* לא להשאיר לסוף החלטה וסיבה של אותו אדם */
   var ok=function(x,y){if(A.length!==2||B.length!==2)return true;var p=A[0]===x?A[1]:A[0],q=B[0]===y?B[1]:B[0];return p.s!==q.s};
   var r=triple(A,B,F,ok)||triple(A,B,all,ok)||triple(A,B,all)||triple(A,sh(d.b),all)||triple(sh(d.a),B,all)||triple(sh(d.a),sh(d.b),all);
   if(r)['a','b','f'].forEach(function(p){used[p][r[p].s]=1});
   return r}
 }}
if(typeof module!=='undefined')module.exports=makeMixer;
