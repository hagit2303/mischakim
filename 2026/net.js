/* שליחה עם ניסיונות חוזרים. בלי חשבון, בלי עוגיות */
window.net=function(api,body,o){
 if(location.hash==='#demo'&&window.demo)return new Promise(function(k){setTimeout(function(){k(JSON.parse(JSON.stringify(demo(body))))},500)});
 o=o||{};var tries=o.tries||1,wait=o.wait||20000;
 function once(){
  var c=new AbortController(),t=setTimeout(function(){c.abort()},wait);
  return fetch(api,{method:'POST',body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:c.signal})
   .then(function(r){return r.json()}).then(function(j){clearTimeout(t);if(j&&j.error==='server')throw new Error('server');return j},function(e){clearTimeout(t);throw e});
 }
 function go(n){return once().catch(function(e){if(n>=tries)throw e;if(o.onretry)o.onretry(n);
  return new Promise(function(k){setTimeout(k,Math.min(8000,900*n)+Math.random()*1400)}).then(function(){return go(n+1)})})}
 return go(1);
};
/* מסדר התחלות כפולות, כדי שהמשפט יתחבר לפתיח שלו */
window.fixA=function(t){return t.replace(/^(אני\s+)?החלטתי\s+/,'')};
window.fixB=function(t){t=t.replace(/^זה לא קרה\s+/,'').replace(/^כי\s+/,'');
 return /^(בגלל|מפני|משום|עקב|מתוך)\s/.test(t)?{l:'זה לא קרה',t:t}:{l:'זה לא קרה כי',t:t}};
window.FEEL=[['אכזבה','😞'],['תסכול','😤'],['אשמה','😬'],['בושה','🙈'],['עצב','😢'],['לחץ','😰'],['קנאה','😒'],['הקלה','😅']];
/* הדגמה בלבד, עם משפטים מומצאים. שום דבר לא נשמר */
if(location.hash==='#demo'){(function(){
 var L=[['ללמוד לנגן בגיטרה','הגיטרה עוד לא ידעה שהיא שלי',0],['לקום כל בוקר בשש ולרוץ','השעון המעורר לא היה בעניין',7],['להפסיק לאכול שוקולד בלילה','היה מבצע',2],['לסדר את החדר אחת ולתמיד, כולל הארון העליון','החתול ישב לי בדיוק על הערימה שרציתי להתחיל ממנה',1],['לקרוא ספר בחודש','הנטפליקס שאל אם אני עדיין כאן, ולא היה נעים להגיד שלא',3],['ללמוד לבשל','בגלל האזעקה של גלאי העשן',5]];
 var I=L.map(function(x,i){return{id:'d'+i,a:x[0],b:x[1],f:x[2],oa:0,ob:0}});
 window.demo=function(b){
  if(b.action==='list')return{ok:true,items:I};
  if(b.action==='set'){b.items.forEach(function(q){I.forEach(function(x){if(x.id===q.id)x['o'+q.p]=q.v})});return{ok:true}}
  if(b.action==='clear'){I=[];return{ok:true}}
  if(b.action==='screen')return{ok:true,n:I.length,a:I.map(function(x){return{s:x.id,t:x.a}}),b:I.map(function(x){return{s:x.id,t:x.b}}),f:I.map(function(x){return{s:x.id,f:x.f}})};
  return{ok:true,r:'demo'}}
})()}
