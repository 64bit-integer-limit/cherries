(function(){
function init(w){
const d=w.document;
if(!d||d.getElementById('cherry-macro-overlay'))return;

const cBg='rgb(24,12,20)',cText='rgb(252,231,243)',cMain='rgb(244,63,94)',cPanel='rgb(41,18,32)',cPanelOn='rgb(59,18,40)',cBord='rgb(76,29,50)',cAccent='rgb(251,113,133)',cSoft='rgb(253,164,175)',cName='rgb(255,241,242)',cDark='rgb(136,19,55)',cDarkBd='rgb(190,18,60)',cOn='rgb(225,29,72)';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const bs=(bg,bd)=>'background:'+bg+';color:white;border:2px solid '+bd+';padding:2px 8px;cursor:pointer;';
const IS='background:'+cPanel+';color:'+cText+';border:2px solid '+cBord+';padding:4px;';

if(!d.getElementById('cherries-font')){
const st=d.createElement('style');
st.id='cherries-font';
st.textContent="@font-face{font-family:'Monocraft';src:url('https:\x2f\x2fcdn.jsdelivr.net/gh/IdreesInc/Monocraft@main/dist/Monocraft-ttf/Monocraft.ttf') format('truetype');font-weight:normal;font-style:normal;}\x23cherry-macro-overlay,\x23cherry-macro-overlay *,\x23cherry-hud,\x23cherry-hud *{font-family:'Monocraft','Minecraft',monospace !important;box-shadow:none !important;border-radius:0px !important;}\x23cherry-macro-overlay *:not(input):not(textarea){text-transform:lowercase !important;}\x23cherry-macro-overlay input,\x23cherry-macro-overlay textarea{text-transform:none !important;}\x23cherry-hud *{text-transform:lowercase !important;}";
d.head.appendChild(st);
}

const K='cherries_macros_v1',TK='cherries_gui_bind_v1';
let M=JSON.parse(localStorage.getItem(K)||'[]'),GB=localStorage.getItem(TK)||'ShiftRight',O=false,R={};
let dead=false;
const D=d.createElement('div');
D.id='cherry-macro-overlay';
Object.assign(D.style,{position:'fixed',top:'50\x25',left:'50\x25',transform:'translate(-50\x25,-50\x25)',width:'510px',maxHeight:'85vh',backgroundColor:cBg,color:cText,border:'2px solid '+cMain,zIndex:'2147483647',display:'none',flexDirection:'column',padding:'16px',overflowY:'auto'});
D.innerHTML=
'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">'+
'<strong style="color:'+cMain+';font-size:18px;">cherries</strong>'+
'<div style="display:flex;gap:6px;">'+
'<button id="cm-bind-btn" style="'+bs(cPanel,cBord)+'">gui: '+GB.toLowerCase()+'</button>'+
'<button id="cm-hud-btn" style="'+bs(cPanel,cBord)+'">hud: '+(localStorage.getItem('cherries_hud_v1')==='0'?'off':'on')+'</button>'+
'<button id="cm-help-btn" style="'+bs(cPanel,cBord)+'">help</button>'+
'<button id="cm-kill" style="'+bs(cDark,cDarkBd)+'">unload</button>'+
'<button id="cm-close" style="'+bs(cDark,cDarkBd)+'">x</button>'+
'</div></div>'+
'<div id="cm-manual" style="display:none;background:'+cPanel+';border:2px solid '+cBord+';padding:8px;margin-bottom:10px;font-size:13px;line-height:1.5;">'+
'<strong style="color:'+cAccent+';">commands:</strong><br>'+
'swap [1-9] - switch hotbar slot 1-9<br>'+
'click [left/right] - single left or right click<br>'+
'mhold [left/right] - hold mouse button down<br>'+
'mrelease [left/right] - release held mouse button<br>'+
'drag [dx] [dy] - move/drag camera or cursor by x, y pixels<br>'+
'key [code] - tap key (e.g. w, space, shift)<br>'+
'hold [code] - hold key down until released<br>'+
'release [code] - release a held key<br>'+
'wait [ms] - pause in milliseconds (1000 = 1s)<br>'+
'loop [count] - repeat lines inside loop ... end (0 = infinite)<br>'+
'chat [text] - send chat message or command<br><br>'+
'commands are split by new lines or by semicolons (not inside chat lines).<br><br>'+
'<strong style="color:'+cAccent+';">example (hold mine + slow turn):</strong><br>'+
'<span style="color:'+cSoft+';">mhold left<br>loop 10<br>drag 15 0<br>wait 100<br>end<br>mrelease left</span><br><br>'+
'trigger can be a key, or leftclick / rightclick (works while in game, click still reaches the game).<br><br>'+
'press trigger key again to stop an active macro.'+
'</div>'+
'<div id="cm-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;"></div>'+
'<div style="display:flex;flex-direction:column;gap:6px;">'+
'<input id="cm-name" placeholder="macro name" style="'+IS+'">'+
'<input id="cm-key" placeholder="trigger key (e.g. r, leftclick, rightclick)" style="'+IS+'">'+
'<textarea id="cm-code" rows="6" placeholder="commands, one per line (or separated by ;)" style="'+IS+'resize:vertical;"></textarea>'+
'<div style="display:flex;gap:6px;">'+
'<button id="cm-save" style="'+bs(cOn,cDark)+'padding:6px;flex:1;">+ save macro</button>'+
'<button id="cm-load" style="'+bs(cPanel,cBord)+'padding:6px;">load file</button>'+
'</div>'+
'<div style="display:flex;gap:6px;">'+
'<input id="cm-fname" placeholder="export file name" style="'+IS+'flex:1;">'+
'<button id="cm-export" style="'+bs(cPanel,cBord)+'padding:6px;">export</button>'+
'</div>'+
'<input id="cm-file" type="file" accept=".json,.txt,application/json" style="display:none;">'+
'<div id="cm-status" style="font-size:12px;color:'+cAccent+';min-height:15px;"></div>'+
'</div>';
d.body.appendChild(D);

const HK='cherries_hud_v1',cHud='rgb(244,63,94)';
let HUD=localStorage.getItem(HK)!=='0';
const H=d.createElement('div');
H.id='cherry-hud';
Object.assign(H.style,{position:'fixed',top:'4px',right:'6px',zIndex:'2147483646',pointerEvents:'none',display:'flex',flexDirection:'column',alignItems:'flex-end',fontSize:'18px',lineHeight:'1.25'});
d.body.appendChild(H);
const LOGO='<div style="color:'+cHud+';font-size:36px;line-height:1;padding:0 9px 3px 0;letter-spacing:1px;text-shadow:0 0 4px '+cHud+',0 0 12px '+cHud+',0 0 24px rgba(244,63,94,0.65),2px 2px 0 rgba(0,0,0,0.85);white-space:pre;">cherries</div>';
function hud(){
H.style.display=HUD?'flex':'none';
const rows=[];
M.forEach((m,i)=>{if(m.enabled)rows.push({t:(R[i]?'> ':'')+m.name+' ['+m.key+']',run:!!R[i]});});
rows.sort((a,b)=>b.t.length-a.t.length);
H.innerHTML=LOGO+rows.map(r=>'<div style="color:'+cHud+';background:'+(r.run?'rgba(244,63,94,0.28)':'rgba(0,0,0,0.5)')+';padding:0 6px 0 8px;border-right:3px solid '+cHud+';text-shadow:1px 1px 0 rgba(0,0,0,0.8);white-space:pre;">'+esc(r.t)+'</div>').join('');
}

['keydown','keyup','keypress','mousedown','mouseup','click','pointerdown','pointerup','wheel','contextmenu'].forEach(ev=>{
D.addEventListener(ev,e=>{e.stopPropagation();});
});
D.addEventListener('click',e=>{
if(e.target&&e.target.matches&&e.target.matches('input,textarea'))e.target.focus();
});

const S=ms=>new Promise(r=>setTimeout(r,ms)),C=()=>d.querySelector('canvas')||w;
let mx=w.innerWidth/2,my=w.innerHeight/2,mBtns=0;


function mkKey(type,o){const e=new KeyboardEvent(type,o);try{Object.defineProperty(e,'keyCode',{get:()=>o.keyCode});Object.defineProperty(e,'which',{get:()=>o.which});}catch(x){}return e;}
function normCode(raw){
const s=raw.trim().toLowerCase();
if(s.length===1&&s>='a'&&s<='z')return{code:'Key'+s.toUpperCase(),key:s,num:s.toUpperCase().charCodeAt(0)};
if(s.length===1&&s>='0'&&s<='9')return{code:'Digit'+s,key:s,num:48+Number(s)};
if(s.startsWith('key')&&s.length===4){const ch=s[3];return{code:'Key'+ch.toUpperCase(),key:ch,num:ch.toUpperCase().charCodeAt(0)};}
if(s==='space')return{code:'Space',key:' ',num:32};
if(s==='shiftleft'||s==='shift')return{code:'ShiftLeft',key:'Shift',num:16};
if(s==='controlleft'||s==='ctrl')return{code:'ControlLeft',key:'Control',num:17};
if(s==='enter')return{code:'Enter',key:'Enter',num:13};
if(s==='escape'||s==='esc')return{code:'Escape',key:'Escape',num:27};
return{code:raw,key:s,num:s.charCodeAt(0)};
}
function kd(raw){const t=C(),k=normCode(raw),o={key:k.key,code:k.code,keyCode:k.num,which:k.num,bubbles:true,cancelable:true};t.dispatchEvent(mkKey('keydown',o));}
function ku(raw){const t=C(),k=normCode(raw),o={key:k.key,code:k.code,keyCode:k.num,which:k.num,bubbles:true,cancelable:true};t.dispatchEvent(mkKey('keyup',o));}
function tk(raw){kd(raw);setTimeout(()=>ku(raw),30);}
function md(b){const t=C(),r=b==='right',btn=r?2:0;mBtns|=(r?2:1);const o={button:btn,buttons:mBtns,bubbles:true,cancelable:true,view:w,clientX:mx,clientY:my};t.dispatchEvent(new MouseEvent('mousedown',o));}
function mu(b){const t=C(),r=b==='right',btn=r?2:0;mBtns&=~(r?2:1);const o={button:btn,buttons:mBtns,bubbles:true,cancelable:true,view:w,clientX:mx,clientY:my};t.dispatchEvent(new MouseEvent('mouseup',o));}
function tm(b){md(b);setTimeout(()=>mu(b),30);}
function mm(dx,dy){const t=C();mx+=dx;my+=dy;const o={buttons:mBtns,bubbles:true,cancelable:true,view:w,clientX:mx,clientY:my,movementX:dx,movementY:dy};const ev=new MouseEvent('mousemove',o);try{Object.defineProperty(ev,'movementX',{get:()=>dx});Object.defineProperty(ev,'movementY',{get:()=>dy});}catch(x){}t.dispatchEvent(ev);}


function ck(ch){
const up=ch.toUpperCase(),isL=/[a-z]/i.test(ch),isD=/[0-9]/.test(ch);
let code='',num=ch.charCodeAt(0),shift=false;
const P={'/':['Slash',191],'.':['Period',190],',':['Comma',188],'-':['Minus',189],'_':['Minus',189,1],' ':['Space',32],':':['Semicolon',186,1],';':['Semicolon',186],'=':['Equal',187],'+':['Equal',187,1],"'":['Quote',222],'!':['Digit1',49,1],'?':['Slash',191,1]};
if(isL){code='Key'+up;num=up.charCodeAt(0);shift=ch!==ch.toLowerCase();}
else if(isD){code='Digit'+ch;}
else if(P[ch]){code=P[ch][0];num=P[ch][1];shift=!!P[ch][2];}
return{code:code,key:ch,num:num,shift:shift};
}
async function typeChat(txt){
for(const ch of txt){
const k=ck(ch),o={key:k.key,code:k.code,keyCode:k.num,which:k.num,shiftKey:k.shift,bubbles:true,cancelable:true},t=C();
t.dispatchEvent(mkKey('keydown',o));
await S(12);
t.dispatchEvent(mkKey('keyup',o));
await S(12);
}
}

function parseLines(txt){
const out=[];
txt.split(/\r?\n/).forEach(raw=>{
const x=raw.trim();
if(!x)return;
if(/^chat\s/i.test(x)){out.push(x);return;}
x.split(';').forEach(y=>{const z=y.trim();if(z)out.push(z);});
});
return out;
}

async function execLines(lines,tok){
let i=0;
while(i<lines.length){
if(tok.stop)return;
const l=lines[i],parts=l.split(/\s+/),cmd=parts[0].toLowerCase(),arg=l.slice(parts[0].length).trim();
if(cmd==='loop'){
const cnt=parseInt(arg,10)||0;
let depth=1,j=i+1,sub=[];
while(j<lines.length&&depth>0){
const w0=lines[j].split(/\s+/)[0].toLowerCase();
if(w0==='loop')depth++;
else if(w0==='end')depth--;
if(depth>0)sub.push(lines[j]);
j++;
}
let iter=0;
while(!tok.stop&&(cnt===0||iter<cnt)){
await execLines(sub,tok);
iter++;
if(cnt===0)await S(10);
}
i=j;
continue;
}
if(cmd==='wait')await S(parseInt(arg,10)||50);
else if(cmd==='swap'){const s=parseInt(arg,10);if(s>=1&&s<=9)tk('Digit'+s);}
else if(cmd==='click')tm(arg.toLowerCase());
else if(cmd==='mhold'){const b=arg.toLowerCase();md(b);tok.mheld.add(b);}
else if(cmd==='mrelease'){const b=arg.toLowerCase();mu(b);tok.mheld.delete(b);}
else if(cmd==='drag'){const[x,y]=arg.split(/\s+/).map(Number);mm(x||0,y||0);}
else if(cmd==='key')tk(arg);
else if(cmd==='hold'){kd(arg);tok.held.add(arg);}
else if(cmd==='release'){ku(arg);tok.held.delete(arg);}
else if(cmd==='chat'){tk('KeyT');await S(150);await typeChat(arg);await S(60);tk('Enter');}
i++;
}
}

async function runMacro(idx,txt){
if(R[idx]){
R[idx].stop=true;
R[idx].held.forEach(k=>ku(k));
R[idx].mheld.forEach(b=>mu(b));
delete R[idx];
ren();
return;
}
const tok={stop:false,held:new Set(),mheld:new Set()};
R[idx]=tok;
ren();
const lines=parseLines(txt);
await execLines(lines,tok);
tok.held.forEach(k=>ku(k));
tok.mheld.forEach(b=>mu(b));
if(R[idx]===tok){delete R[idx];ren();}
}

function ren(){
if(dead)return;
const L=d.getElementById('cm-list');
L.innerHTML='';
M.forEach((m,i)=>{
const active=!!R[i],r=d.createElement('div');
Object.assign(r.style,{display:'flex',justifyContent:'space-between',alignItems:'center',background:active?cPanelOn:cPanel,padding:'6px 10px',border:'2px solid '+(active?cAccent:cBord)});
r.innerHTML=
'<div><strong style="color:'+cName+';">'+esc(m.name)+'</strong> <span style="color:'+cAccent+';">['+esc(m.key)+']</span>'+(active?' <span style="color:'+cSoft+';">(running)</span>':'')+'</div>'+
'<div style="display:flex;gap:6px;">'+
'<button data-e="'+i+'" style="'+bs(cPanel,cBord)+'">edit</button>'+
'<button data-t="'+i+'" style="'+bs(m.enabled?cOn:cBord,cDark)+'">'+(m.enabled?'on':'off')+'</button>'+
'<button data-d="'+i+'" style="'+bs(cDark,cDarkBd)+'">del</button>'+
'</div>';
L.appendChild(r);
});
hud();
}
function sv(){localStorage.setItem(K,JSON.stringify(M));ren();}

const hudBtn=d.getElementById('cm-hud-btn');
hudBtn.onclick=()=>{HUD=!HUD;localStorage.setItem(HK,HUD?'1':'0');hudBtn.textContent='hud: '+(HUD?'on':'off');hud();};
d.getElementById('cm-help-btn').onclick=()=>{const m=d.getElementById('cm-manual');m.style.display=m.style.display==='none'?'block':'none';};
let binding=false;
const bindBtn=d.getElementById('cm-bind-btn');
bindBtn.onclick=()=>{binding=true;bindBtn.textContent='press key...';};
function status(t){const el=d.getElementById('cm-status');if(el)el.textContent=t;}
function upsert(n,k,c,en){
n=String(n).trim()||'unnamed macro';
const i=M.findIndex(m=>m.name.toLowerCase()===n.toLowerCase());
if(i>=0){
if(R[i]){R[i].stop=true;R[i].held.forEach(x=>ku(x));R[i].mheld.forEach(x=>mu(x));delete R[i];}
M[i]={name:n,key:k,code:c,enabled:en===undefined?M[i].enabled:en};
return'u';
}
M.push({name:n,key:k,code:c,enabled:en===undefined?true:en});
return'a';
}
d.getElementById('cm-save').onclick=()=>{
const n=d.getElementById('cm-name').value.trim()||'unnamed macro',k=d.getElementById('cm-key').value.trim().toLowerCase().replace(/\s+/g,''),c=d.getElementById('cm-code').value.trim();
if(!k||!c){status('enter both a trigger key and commands.');return;}
const r=upsert(n,k,c);
d.getElementById('cm-name').value='';
d.getElementById('cm-key').value='';
d.getElementById('cm-code').value='';
sv();
status((r==='u'?'overwrote ':'saved ')+n);
};
const fileIn=d.getElementById('cm-file');
d.getElementById('cm-load').onclick=()=>{fileIn.click();};
fileIn.onchange=()=>{
const f=fileIn.files&&fileIn.files[0];
if(!f)return;
const fr=new FileReader();
fr.onload=()=>{
try{
let data=JSON.parse(fr.result);
if(!Array.isArray(data))data=[data];
let a=0,u=0,bad=0;
data.forEach(x=>{
if(x&&typeof x.name==='string'&&typeof x.key==='string'&&typeof x.code==='string'){
const r=upsert(x.name,x.key.toLowerCase().replace(/\s+/g,''),x.code,x.enabled===false?false:true);
if(r==='u')u++;else a++;
}else bad++;
});
sv();
status('loaded '+a+' new, '+u+' overwritten'+(bad?', '+bad+' skipped':''));
}catch(err){status('could not read that file');}
fileIn.value='';
};
fr.readAsText(f);
};
const fnameIn=d.getElementById('cm-fname');
fnameIn.value=localStorage.getItem('cherries_fname_v1')||'cherries-macros';
d.getElementById('cm-export').onclick=()=>{
let nm=fnameIn.value.replace(/[\\\/:*?"<>|]/g,'_').replace(/[\u0000-\u001f]/g,'').trim().replace(/\.json$/i,'').trim();
if(!nm)nm='cherries-macros';
localStorage.setItem('cherries_fname_v1',nm);
fnameIn.value=nm;
const bl=new Blob([JSON.stringify(M,null,1)],{type:'application/json'});
const url=URL.createObjectURL(bl),an=d.createElement('a');
an.href=url;an.download=nm+'.json';
d.body.appendChild(an);an.click();
setTimeout(()=>{an.remove();URL.revokeObjectURL(url);},800);
status('exported '+M.length+' macros as '+nm+'.json');
};
d.getElementById('cm-list').onclick=e=>{
if(e.target.dataset.e!==undefined){
const m=M[Number(e.target.dataset.e)];
if(m){
d.getElementById('cm-name').value=m.name;
d.getElementById('cm-key').value=m.key;
d.getElementById('cm-code').value=m.code;
status('editing '+m.name+' (save with the same name to overwrite)');
d.getElementById('cm-code').scrollIntoView({block:'nearest'});
}
return;
}
if(e.target.dataset.t!==undefined){
const i=Number(e.target.dataset.t);
M[i].enabled=!M[i].enabled;
sv();
}else if(e.target.dataset.d!==undefined){
const i=Number(e.target.dataset.d);
if(R[i]){R[i].stop=true;R[i].held.forEach(k=>ku(k));R[i].mheld.forEach(b=>mu(b));delete R[i];}
M.splice(i,1);
sv();
}
};
let lockedBefore=false;
function tog(){
O=!O;
D.style.display=O?'flex':'none';
if(O){
lockedBefore=!!d.pointerLockElement;
if(lockedBefore)d.exitPointerLock();
}else if(lockedBefore){
lockedBefore=false;
const cv=d.querySelector('canvas');
try{if(cv)cv.requestPointerLock();}catch(x){}
setTimeout(()=>tk('Escape'),300);
}
}
d.getElementById('cm-close').onclick=tog;

function typeInto(t,e){
if(e.ctrlKey||e.metaKey||e.altKey)return false;
const s=t.selectionStart,en=t.selectionEnd,k=e.key;
let ins=null;
if(k==='Enter'&&t.tagName==='TEXTAREA')ins='\n';
else if(k.length===1)ins=k;
if(ins!==null){
t.setRangeText(ins,s,en,'end');
t.dispatchEvent(new Event('input',{bubbles:true}));
return true;
}
if(k==='Backspace'){
if(s!==en)t.setRangeText('',s,en,'end');
else if(s>0)t.setRangeText('',s-1,en,'end');
t.dispatchEvent(new Event('input',{bubbles:true}));
return true;
}
if(k==='Delete'){
if(s!==en)t.setRangeText('',s,en,'end');
else if(en<t.value.length)t.setRangeText('',s,en+1,'end');
t.dispatchEvent(new Event('input',{bubbles:true}));
return true;
}
if(k==='ArrowLeft'&&!e.shiftKey){
const p=s!==en?s:Math.max(0,s-1);
t.setSelectionRange(p,p);
return true;
}
if(k==='ArrowRight'&&!e.shiftKey){
const p=s!==en?en:Math.min(t.value.length,en+1);
t.setSelectionRange(p,p);
return true;
}
return false;
}

const onKey=e=>{
if(!e.isTrusted)return;
if(binding){
e.preventDefault();e.stopPropagation();
GB=e.code;
localStorage.setItem(TK,GB);
bindBtn.textContent='gui: '+GB.toLowerCase();
binding=false;
return;
}
const t=e.target;
const inField=t&&['INPUT','TEXTAREA'].includes(t.tagName)&&D.contains(t);
if(inField){
if(typeInto(t,e)){e.preventDefault();e.stopPropagation();}
return;
}
if(e.code===GB){e.preventDefault();e.stopPropagation();tog();return;}
if(O)return;
if(!d.pointerLockElement)return;
const p=e.key.toLowerCase();
M.forEach((m,i)=>{if(m.enabled&&m.key===p)runMacro(i,m.code);});
};
w.addEventListener('keydown',onKey,true);
const onMouse=e=>{
if(!e.isTrusted||O)return;
if(D.contains(e.target))return;
if(!d.pointerLockElement)return;
const p=e.button===0?'leftclick':(e.button===2?'rightclick':'');
if(!p)return;
M.forEach((m,i)=>{if(m.enabled&&m.key===p)runMacro(i,m.code);});
};
w.addEventListener('mousedown',onMouse,true);

function destroy(){
if(dead)return;
dead=true;
Object.keys(R).forEach(k=>{const t=R[k];t.stop=true;t.held.forEach(x=>ku(x));t.mheld.forEach(x=>mu(x));});
R={};
w.removeEventListener('keydown',onKey,true);
w.removeEventListener('mousedown',onMouse,true);
if(O&&lockedBefore){
lockedBefore=false;
const cv=d.querySelector('canvas');
try{if(cv)cv.requestPointerLock();}catch(x){}
setTimeout(()=>tk('Escape'),300);
}
D.remove();
H.remove();
const fs=d.getElementById('cherries-font');
if(fs)fs.remove();
try{delete w.__ck;}catch(x){}
}
w.__ck=destroy;
const killBtn=d.getElementById('cm-kill');
let killArm=0;
killBtn.onclick=()=>{
if(!killArm){
killBtn.textContent='sure?';
killArm=setTimeout(()=>{killArm=0;killBtn.textContent='unload';},3000);
return;
}
clearTimeout(killArm);
d.querySelectorAll('iframe').forEach(f=>{try{if(f.contentWindow.__ck)f.contentWindow.__ck();}catch(x){}});
destroy();
};
ren();
console.log('cherries loaded. press '+GB.toLowerCase()+' to open.');
}
init(window);
document.querySelectorAll('iframe').forEach(f=>{try{init(f.contentWindow);}catch(e){}});
})();
