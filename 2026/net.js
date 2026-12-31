/* שליחה עם ניסיונות חוזרים. בלי חשבון, בלי עוגיות */
window.net=function(api,body,o){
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
