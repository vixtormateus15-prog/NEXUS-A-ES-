// MARBLE RACE AI — painel conectado ao Firebase Realtime Database.
const $ = id => document.getElementById(id);
const COLORS = {Branco:"#f2f4f2",Amarelo:"#f5ca35",Azul:"#398fff",Verde:"#34d17c",Vermelho:"#f04d5a",Cinza:"#929ba1"};
let events=[];
function setConnection(ok,detail){
 $("connectionLabel").textContent=ok?"LEITOR CONECTADO":"LEITOR DESCONECTADO";
 $("connectionTitle").textContent=ok?"Recebendo dados":"Aguardando dispositivo";
 $("connectionDetail").textContent=detail;
 $("deviceName").textContent=ok?"Leitor Android":"Não conectado";
 document.querySelector(".pulse-dot").style.background=ok?"#54d69b":"#e0a84c";
 document.querySelector(".live-tag").innerHTML=ok?'<i></i> CONECTADO':'<i></i> AGUARDANDO DADOS';
}
function render(){
 const n=events.length;
 $("roundCount").textContent=n;
 $("historyCount").textContent=n+(n===1?" REGISTRO":" REGISTROS");
 if(!n){
  $("lastResult").textContent="—";$("lastTime").textContent="Nenhuma rodada recebida";
  $("topColor").textContent="—";$("topColorDetail").textContent="Aguardando histórico";
  $("analysisState").textContent="Inativa";
  $("distributionChart").innerHTML='<div class="empty-chart"><div class="empty-orbit">◌</div><b>Sem dados para analisar</b><span>Quando o leitor enviar rodadas, a distribuição aparecerá aqui.</span></div>';
  $("chartLegend").textContent="Nenhum resultado registrado";
  $("historyBody").innerHTML='<tr><td colspan="4" class="table-empty">Nenhuma rodada recebida. Conecte o leitor Android.</td></tr>';return;
 }
 const counts=Object.fromEntries(Object.keys(COLORS).map(c=>[c,0]));
 events.forEach(e=>{if(counts[e.color]!==undefined)counts[e.color]++});
 const ranked=Object.entries(counts).sort((a,b)=>b[1]-a[1]),last=events[n-1];
 $("lastResult").textContent=last.color||"—";
 $("lastTime").textContent=last.capturedAt?new Date(last.capturedAt).toLocaleString("pt-BR"):"Horário não informado";
 $("topColor").textContent=ranked[0][1]?ranked[0][0]:"—";
 $("topColorDetail").textContent=ranked[0][1]?ranked[0][1]+" de "+n+" registros ("+(ranked[0][1]*100/n).toFixed(1)+"%)":"Sem cor identificada";
 $("analysisState").textContent=n>=30?"Amostra inicial":"Coletando";
 $("distributionChart").innerHTML='<div class="bars">'+ranked.map(([name,v])=>'<div class="barrow"><span>'+name+'</span><div class="track"><div class="fill" style="width:'+(v*100/n)+'%;background:'+COLORS[name]+'"></div></div><b>'+(v*100/n).toFixed(1)+'%</b></div>').join("")+'</div>';
 $("chartLegend").textContent="Frequências observadas em "+n+" resultados";
 $("historyBody").innerHTML=events.slice(-12).reverse().map((e,i)=>'<tr><td>#'+(n-i)+'</td><td><span class="result-dot" style="background:'+(COLORS[e.color]||"#889")+'"></span>'+(e.color||"Não identificado")+'</td><td>'+(e.capturedAt?new Date(e.capturedAt).toLocaleTimeString("pt-BR"):"—")+'</td><td>Leitor Android</td></tr>').join("");
}
function initFirebase(){
 const c=window.MARBLE_FIREBASE_CONFIG;
 if(!c||!c.apiKey||c.apiKey==="COLE_SUA_API_KEY"||!c.databaseURL||c.projectId==="SEU-PROJETO"){setConnection(false,"Configure o Firebase exclusivo do MARBLE RACE AI para ativar a conexão.");return}
 try{
  if(!firebase.apps.length)firebase.initializeApp(c);
  firebase.auth().signInAnonymously().then(()=>{
   firebase.database().ref("marbleRaceAI/events").limitToLast(300).on("value",snap=>{
    const raw=snap.val()||{};
    events=Object.values(raw).filter(x=>x&&typeof x.color==="string"&&COLORS[x.color]);
    events.sort((a,b)=>(a.capturedAt||"").localeCompare(b.capturedAt||""));
    setConnection(events.length>0,events.length?"Último envio recebido do leitor.":"Firebase pronto. Aguardando primeira rodada.");render();
   },err=>setConnection(false,"Falha ao ler dados: "+err.message));
  }).catch(err=>setConnection(false,"Falha na autenticação: "+err.message));
 }catch(e){setConnection(false,"Configuração Firebase inválida.")}
}
$("refreshButton")?.addEventListener("click",render);
render();initFirebase();