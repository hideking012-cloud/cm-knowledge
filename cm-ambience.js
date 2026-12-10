// Optional instrumental background. Narration remains owned by the video element.
(() => {
 'use strict';const root=document.querySelector('.cm-player'),button=root?.querySelector('[data-action="ambience"]'),video=root?.querySelector('video');if(!button||!video)return;
 let enabled=false,context,gain,timer,bar=0,nodes=[];try{enabled=localStorage.getItem('cm-quality:ambience')==='on';}catch{}
 function label(){button.textContent=enabled?'BGM ON':'BGM OFF';button.setAttribute('aria-pressed',String(enabled));}
 function stop(){clearInterval(timer);timer=null;if(gain&&context)gain.gain.setTargetAtTime(0,context.currentTime,.025);for(const node of nodes){try{node.stop(context.currentTime+.08);}catch{}}nodes=[];}
 function chord(){if(!context||video.paused||video.muted||!enabled)return;const now=context.currentTime+.03,notes=[[48,55,62],[45,52,60],[41,48,57],[43,50,59]][bar++%4];
  for(const midi of notes){const oscillator=context.createOscillator(),envelope=context.createGain();oscillator.type='sine';oscillator.frequency.value=440*Math.pow(2,(midi-69)/12);envelope.gain.setValueAtTime(0,now);envelope.gain.linearRampToValueAtTime(.06,now+1.1);envelope.gain.linearRampToValueAtTime(0,now+3.8);oscillator.connect(envelope);envelope.connect(gain);oscillator.start(now);oscillator.stop(now+3.9);nodes.push(oscillator);oscillator.onended=()=>{nodes=nodes.filter(n=>n!==oscillator);oscillator.disconnect();envelope.disconnect();};}
 }
 function sync(){if(!enabled||video.paused||video.muted||document.hidden){stop();return;}try{if(!context){context=new(window.AudioContext||window.webkitAudioContext)();gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);}context.resume().catch(()=>{});gain.gain.setTargetAtTime(.035*video.volume,context.currentTime,.15);if(!timer){bar=0;chord();timer=setInterval(chord,4000);}}catch{enabled=false;stop();label();}}
 button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('cm-quality:ambience',enabled?'on':'off');}catch{}label();sync();});for(const event of ['play','pause','ended','volumechange'])video.addEventListener(event,sync);document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);label();
})();
