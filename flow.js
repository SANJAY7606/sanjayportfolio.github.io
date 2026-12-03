// Project working flows: click a project card, then click a component for details.
(function(){
var P={
rv:{t:'32-Bit Single-Cycle RISC-V Processor',s:'In a single-cycle design, every instruction finishes in one clock cycle.',n:[
['Program counter','mem','Points to the next instruction','A register that holds the address of the instruction to run.','Moves forward by 4 bytes each cycle, or jumps on a branch.'],
['Instruction memory','mem','Stores the program','Memory that returns the 32-bit instruction at the program counter’s address.','Feeds each instruction into the processor.'],
['Control and registers','chip','Decode and read','The control unit decodes the instruction, and the register file supplies the operand values it names.','Decides what the datapath does and reads 32-bit register values.'],
['ALU','alu','Does the maths','The arithmetic logic unit adds, subtracts and compares, and also works out memory addresses.','Performs the calculation for each instruction.'],
['Data memory','mem','Loads and stores','Memory that load instructions read from and store instructions write to.','Gives the processor somewhere to keep data.'],
['Write-back','chip','Saves the result','The result from the ALU or from memory is written into the destination register.','Ends the cycle, so the next instruction starts on the next clock.']]},
dp:{t:'Automated Data Processing Engine',s:'Raw data is parsed, stored in dynamic arrays, sorted and returned.',n:[
['Raw input','mem','Data comes in','The program receives raw text data to process.','Starting point of each processing run.'],
['String parsing','chip','Split and clean','String operations split, trim and clean each record.','Turns messy text into structured fields.'],
['Dynamic arrays','mem','Hold the records','Arrays that grow as records are added, so no fixed size is needed.','Store parsed records while they wait to be sorted.'],
['Sorting algorithm','alu','Put in order','An algorithm that orders the records by a chosen key.','Produces the sorted result quickly.'],
['Output','app','Ready to use','The ordered data is returned for use or display.','Finishes the processing pipeline.']]},
sa:{t:'Smart Agriculture Monitoring System',s:'Sensors feed a NodeMCU, readings go to Firebase, and a phone app monitors and controls the pump.',n:[
['Soil moisture sensor','sensor','Reads soil wetness','Measures how wet the soil is. Its output changes with moisture, and the NodeMCU reads that value.','Shows when the field needs water.'],
['PIR sensor','motion','Detects movement','A passive infrared sensor that notices movement by sensing changes in infrared heat.','Adds movement sensing to the monitoring system.'],
['NodeMCU ESP8266','mcu','Brain with Wi-Fi','A small microcontroller board with built-in Wi-Fi. It reads the sensors and talks to the internet.','Collects readings, sends them to Firebase and switches the pump relay.'],
['Firebase Realtime Database','cloud','Live data log','A cloud database that syncs data in real time to every connected device.','Stores readings as they arrive, for automation and analytics.'],
['MIT App Inventor app','app','Phone dashboard','A mobile app built with block-based programming in MIT App Inventor.','Lets you monitor the field and control the water pump remotely.'],
['Water pump','pump','Waters the field','The pump is switched through a relay module, which lets a small signal control a bigger load.','Runs when the app or the automation asks for water.']]},
fl:{t:'Farm Link LoRa',s:'Field data travels wirelessly over LoRa to a monitoring point. Second place at AVISHKAR 2025.',n:[
['Field sensors','sensor','Measure the field','Sensors in the field measure conditions that matter for crops.','Provide the data a precision agriculture system works from.'],
['LoRa transmitter','radio','Sends over radio','A LoRa module sends small data packets over long distances using very little power.','Carries field readings wirelessly, without needing Wi-Fi.'],
['LoRa receiver','radio','Catches the signal','A second LoRa module receives the packets and passes the data to a controller.','Brings the field data back to one place.'],
['Monitoring','app','See the data','The received data is shown and checked, so decisions rest on real readings.','Completes the precision agriculture monitoring loop.']]}
};
function ic(t){var b='',i;
if(t=='sensor')b='<rect class="st" x="54" y="30" width="12" height="46" rx="4"/><path class="st" d="M60 76v14M20 98h80"/><circle class="dr" cx="40" cy="22" r="4"/><circle class="dr" style="--d:.5s" cx="60" cy="12" r="4"/><circle class="dr" style="--d:1s" cx="80" cy="22" r="4"/>';
if(t=='motion')b='<circle class="rg" cx="60" cy="60" r="20"/><circle class="rg" style="--d:.8s" cx="60" cy="60" r="20"/><circle class="fl mv" cx="60" cy="60" r="8"/>';
if(t=='mcu')b='<rect class="st" x="34" y="34" width="52" height="52" rx="6"/><path class="st" d="M46 34V22M60 34V22M74 34V22M46 86v12M60 86v12M74 86v12M34 46H22M34 60H22M34 74H22M86 46h12M86 60h12M86 74h12"/><circle class="bl" cx="60" cy="60" r="8"/>';
if(t=='cloud')b='<path class="st" d="M38 82a18 18 0 1 1 6-35 24 24 0 0 1 46 8 15 15 0 0 1-4 27z"/><circle class="up" cx="48" cy="102" r="3"/><circle class="up" style="--d:.5s" cx="60" cy="102" r="3"/><circle class="up" style="--d:1s" cx="72" cy="102" r="3"/>';
if(t=='app')b='<rect class="st" x="38" y="14" width="44" height="92" rx="8"/><rect class="st" x="46" y="56" width="28" height="14" rx="7"/><circle class="tg" cx="53" cy="63" r="4"/>';
if(t=='pump')b='<circle class="st" cx="60" cy="60" r="28"/><g class="sp"><path class="st" d="M60 60V38M60 60l19 11M60 60L41 71"/></g><path class="st" d="M88 60h16M16 60h16"/>';
if(t=='radio')b='<circle class="rg" cx="60" cy="60" r="16"/><circle class="rg" style="--d:.6s" cx="60" cy="60" r="16"/><circle class="rg" style="--d:1.2s" cx="60" cy="60" r="16"/><circle class="fl" cx="60" cy="60" r="6"/>';
if(t=='chip')for(i=0;i<4;i++)b+='<rect class="br" style="--d:'+i*.25+'s" x="'+(24+i*20)+'" y="26" width="14" height="70" rx="3"/>';
if(t=='mem')for(i=0;i<9;i++)b+='<rect class="ce" style="--d:'+i*.3+'s" x="'+(24+(i%3)*26)+'" y="'+(24+Math.floor(i/3)*26)+'" width="22" height="22" rx="4"/>';
if(t=='plan')b='<rect class="st" x="28" y="16" width="64" height="88" rx="6"/><path class="ck" d="M40 40l5 5 9-10"/><path class="ck" style="--d:.6s" d="M40 62l5 5 9-10"/><path class="ck" style="--d:1.2s" d="M40 84l5 5 9-10"/><path class="st" d="M64 42h18M64 64h18M64 86h18"/>';
if(t=='alu')b='<path class="st" d="M24 28h28l8 14 8-14h28L84 92H36z"/><path class="st bl" d="M52 66h16M60 58v16"/>';
return '<svg viewBox="0 0 120 120" aria-hidden="true">'+b+'</svg>'}

document.body.insertAdjacentHTML('beforeend','<dialog class="pv" id="pv" aria-labelledby="pt"><div class="in"><button class="x" id="px" type="button">Close</button><span class="k">Working flow</span><h3 id="pt"></h3><p class="sub" id="ps"></p><div class="flow" id="fw"></div><div class="ctl"><button class="rp" id="pl" type="button">Replay flow</button><span>Select a component to open it</span></div><div class="pn" id="pn" hidden></div></div></dialog>');
var dlg=document.getElementById('pv'),fw=document.getElementById('fw'),pn=document.getElementById('pn'),tm,last,
red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function play(){clearInterval(tm);var ns=fw.querySelectorAll('.nd'),ix=-1;ns.forEach(function(n){n.classList.remove('on','sel')});pn.hidden=true;
 if(red)return;function step(){ns.forEach(function(n){n.classList.remove('on')});ix=(ix+1)%ns.length;ns[ix].classList.add('on')}step();tm=setInterval(step,1200)}
function openP(id,el){var d=P[id];if(!d)return;last=el;
 document.getElementById('pt').textContent=d.t;document.getElementById('ps').textContent=d.s;
 fw.innerHTML=d.n.map(function(n,i){return (i?'<span class="cn" style="--k:'+i+'"><i></i></span>':'')+'<button class="nd" type="button" data-i="'+i+'">'+ic(n[1])+'<span><b>'+n[0]+'</b><em>'+n[2]+'</em></span></button>'}).join('');
 fw.onclick=function(e){var b=e.target.closest('.nd');if(!b)return;clearInterval(tm);
  fw.querySelectorAll('.nd').forEach(function(n){n.classList.remove('on','sel')});b.classList.add('sel');
  var n=d.n[+b.dataset.i];pn.hidden=false;pn.style.animation='none';void pn.offsetWidth;pn.style.animation='';
  pn.innerHTML='<div class="ic">'+ic(n[1])+'</div><div><h4>'+n[0]+'</h4><p><b>What it does</b>'+n[3]+'</p><p><b>In this project</b>'+n[4]+'</p></div>';
  pn.scrollIntoView({block:'nearest',behavior:red?'auto':'smooth'})};
 dlg.showModal();dlg.scrollTop=0;document.documentElement.style.overflow='hidden';play()}
dlg.addEventListener('close',function(){clearInterval(tm);document.documentElement.style.overflow='';if(last)last.focus()});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
document.getElementById('px').onclick=function(){dlg.close()};
document.getElementById('pl').onclick=play;
document.querySelectorAll('.project-card[data-id]').forEach(function(el){
 el.addEventListener('click',function(){openP(el.dataset.id,el)});
 el.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(el.dataset.id,el)}})});
})();
