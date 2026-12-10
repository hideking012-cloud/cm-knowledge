/* One media element owns picture, narration, seeking and playback rate. No browser TTS. */
(() => {
 'use strict';
 const root=document.querySelector('.cm-player'),node=document.getElementById('cm-lesson-data');if(!root||!node)return;
 const D=JSON.parse(node.textContent),video=root.querySelector('video'),q=s=>root.querySelector(s);
 const play=q('[data-action="play"]'),mute=q('[data-action="mute"]'),cc=q('[data-action="captions"]'),full=q('[data-action="fullscreen"]');
 const voice=q('[name="voice"]'),rate=q('[name="rate"]'),seek=q('[name="seek"]'),chapter=q('[name="chapter"]'),time=q('.cm-time'),cap=q('.cm-captions'),status=q('.cm-status');
 const store=(key,value)=>{try{if(value===undefined)return localStorage.getItem('cm-quality:'+key);localStorage.setItem('cm-quality:'+key,value);}catch{}return null;};
 const fmt=t=>{const n=Math.max(0,Math.floor(t||0));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
 let selected='female',pending=null,revision=0,controller=null,showCaptions=store('captions')!=='off';
 const duration=()=>Number.isFinite(video.duration)&&video.duration>0?video.duration:D.duration;
 const position=()=>pending?pending.target:video.currentTime||0;
 const cuesFor=key=>D.voices[key]?.cues||D.cues||[];
 const setStatus=message=>{status.textContent=message;};
 function update(){
  const current=position(),total=duration(),playing=pending?pending.playing:!video.paused&&!video.ended;
  play.textContent=playing?'一時停止':'再生';play.setAttribute('aria-label',playing?'一時停止':'再生');play.setAttribute('aria-pressed',String(playing));
  mute.textContent=video.muted?'音声 OFF':'音声 ON';mute.setAttribute('aria-label',video.muted?'音声をオン':'音声をオフ');mute.setAttribute('aria-pressed',String(!video.muted));
  cc.textContent=showCaptions?'字幕 ON':'字幕 OFF';cc.setAttribute('aria-pressed',String(showCaptions));cap.hidden=!showCaptions;
  seek.max=String(total);seek.value=String(current);seek.style.setProperty('--progress',`${Math.min(100,current/total*100)}%`);seek.setAttribute('aria-valuetext',`${fmt(current)} / ${fmt(total)}`);time.textContent=`${fmt(current)} / ${fmt(total)}`;
  let ci=0;for(let i=1;i<D.chapters.length;i++)if(D.chapters[i].start<=current+.02)ci=i;chapter.value=String(ci);
  for(const b of root.querySelectorAll('[data-chapter]')){if(Number(b.dataset.chapter)===ci)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');}
  const cues=cuesFor(selected),index=lowerCue(cues,current),cue=cues[index];cap.textContent=cue&&current>=cue.start&&current<cue.end?cue.text:'';
 }
 function lowerCue(cues,t){let lo=0,hi=cues.length-1,result=-1;while(lo<=hi){const mid=(lo+hi)>>1;if(cues[mid].start<=t){result=mid;lo=mid+1;}else hi=mid-1;}return result;}
 async function start(){try{await video.play();setStatus('');}catch(error){setStatus(error.name==='NotAllowedError'?'再生ボタンを押してください。':'再生できませんでした。「再読み込み」をお試しください。');}update();}
 function toggle(){if(pending){pending.playing=!pending.playing;update();return;}if(video.paused||video.ended){if(video.ended)video.currentTime=0;start();}else video.pause();}
 function go(t){const target=Math.max(0,Math.min(duration()-.02,t));if(pending)pending.target=target;else if(video.readyState>=1)video.currentTime=target;else pending={target,playing:false,revision:++revision};update();}
 function switchVoice(key){
  if(!D.voices[key])return;let target=position();const previous=cuesFor(selected),currentCue=previous[lowerCue(previous,target)],nextCue=currentCue&&cuesFor(key).find(c=>c.id===currentCue.id);
  if(currentCue&&nextCue&&target<=currentCue.end){const oldEnd=currentCue.speechEnd||currentCue.end,newEnd=nextCue.speechEnd||nextCue.end;
   if(target<=oldEnd){const fraction=Math.max(0,Math.min(1,(target-currentCue.start)/Math.max(.01,oldEnd-currentCue.start)));target=nextCue.start+fraction*(newEnd-nextCue.start);}
   else{const fraction=Math.max(0,Math.min(1,(target-oldEnd)/Math.max(.01,currentCue.end-oldEnd)));target=newEnd+fraction*(nextCue.end-newEnd);}
  }
  const state={target,playing:pending?pending.playing:!video.paused&&!video.ended,revision:++revision};
  selected=key;pending=state;video.pause();if(controller)controller.abort();controller=new AbortController();const signal=controller.signal;
  setStatus('音声を切り替えています…');root.setAttribute('aria-busy','true');
  const finish=()=>{if(pending!==state)return;pending=null;root.removeAttribute('aria-busy');setStatus('');update();if(state.playing)start();};
  video.addEventListener('loadedmetadata',()=>{
   if(pending!==state)return;video.playbackRate=Number(rate.value);const target=Math.min(state.target,Math.max(0,video.duration-.02));
   if(Math.abs(video.currentTime-target)>.04){video.addEventListener('seeked',finish,{once:true,signal});video.currentTime=target;}else finish();
  },{once:true,signal});
  const trackElement=video.querySelector('track');if(trackElement&&D.voices[key].vtt)trackElement.src=D.voices[key].vtt;
  video.src=D.voices[key].src;video.load();store('voice',key);update();
 }
 voice.replaceChildren(...Object.entries(D.voices).map(([key,v])=>new Option(v.label,key)));voice.value=selected;
 const savedRate=Number(store('rate'));rate.value=[.75,1,1.25,1.5,1.75,2].includes(savedRate)?String(savedRate):'1';video.playbackRate=Number(rate.value);video.muted=store('muted')==='true';
 chapter.replaceChildren(...D.chapters.map((c,i)=>new Option(`${i+1}. ${c.label} — ${fmt(c.start)}`,String(i))));
 const chapters=q('.cm-chapters');for(const [i,c]of D.chapters.entries()){const b=document.createElement('button');b.type='button';b.dataset.chapter=String(i);b.textContent=`${i+1}. ${c.label}`;b.addEventListener('click',()=>go(c.start));chapters.appendChild(b);}
 play.addEventListener('click',toggle);video.addEventListener('click',toggle);mute.addEventListener('click',()=>{video.muted=!video.muted;store('muted',String(video.muted));update();});
 voice.addEventListener('change',()=>switchVoice(voice.value));rate.addEventListener('change',()=>{video.playbackRate=Number(rate.value);store('rate',rate.value);});
 cc.addEventListener('click',()=>{showCaptions=!showCaptions;store('captions',showCaptions?'on':'off');update();});
 seek.addEventListener('input',()=>go(Number(seek.value)));chapter.addEventListener('change',()=>go(D.chapters[Number(chapter.value)].start));
 q('[data-action="reload"]').addEventListener('click',()=>switchVoice(selected));
 const fullscreen=()=>document.fullscreenElement===root||root.classList.contains('cm-full');
 function fullLabel(){full.textContent=fullscreen()?'全画面を終了':'全画面';full.setAttribute('aria-pressed',String(fullscreen()));}
 function leave(){root.classList.remove('cm-full');document.body.classList.remove('cm-full-open');if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});fullLabel();}
 function fallback(){root.classList.add('cm-full');document.body.classList.add('cm-full-open');fullLabel();}
 full.addEventListener('click',()=>{if(fullscreen())leave();else if(root.requestFullscreen)root.requestFullscreen().then(fullLabel).catch(fallback);else fallback();});
 document.addEventListener('fullscreenchange',fullLabel);
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'){leave();return;}if(e.target.matches('input,select,button,a,summary,textarea'))return;
  if(e.code==='Space'||e.key.toLowerCase()==='k'){e.preventDefault();toggle();}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(position()+(e.key==='ArrowRight'?5:-5));}
  else if(e.key.toLowerCase()==='m')mute.click();else if(e.key.toLowerCase()==='c')cc.click();else if(e.key.toLowerCase()==='f')full.click();
 });
 for(const event of ['timeupdate','seeked','play','pause','ended','durationchange','volumechange'])video.addEventListener(event,update);
 video.addEventListener('loadedmetadata',()=>{video.playbackRate=Number(rate.value);if(video.textTracks[0])video.textTracks[0].mode='hidden';if(pending&&!controller){const state=pending;video.currentTime=Math.min(state.target,duration()-.02);pending=null;}update();});
 video.addEventListener('waiting',()=>{if(!video.paused&&!pending)setStatus('動画を読み込んでいます…');});video.addEventListener('playing',()=>setStatus(''));
 video.addEventListener('error',()=>{if(controller)controller.abort();pending=null;root.removeAttribute('aria-busy');setStatus('動画を読み込めませんでした。接続を確認して「再読み込み」を押してください。');update();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(pending)pending.playing=false;video.pause();update();}});window.addEventListener('pagehide',()=>video.pause());
 if(video.textTracks[0])video.textTracks[0].mode='hidden';video.controls=false;
 function linkedChapter(){let id;try{const match=/^#chapter=([^&]+)/.exec(window.location?.hash||'');if(!match)return;id=decodeURIComponent(match[1]);}catch{return;}const target=D.chapters.find(c=>c.id===id);if(target)go(target.start);}
 const savedVoice=store('voice');if(savedVoice&&savedVoice!==selected&&D.voices[savedVoice]){voice.value=savedVoice;switchVoice(savedVoice);}linkedChapter();window.addEventListener('hashchange',linkedChapter);update();
})();
