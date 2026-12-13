import {MesaPOVEngine} from './pov-engine.js';

const stories=[
  {label:'THE WORLD OF MESA SOLEIL',heading:'A seat at<br>the <em>table.</em>',description:'Good food begins a story. The people around it make it yours.',body:'Begin with a glimpse of the table: settings, ceramics and details from the supplied Mesa Soleil photographs.',images:[['IMG_2563.jpg','Menus and a place setting'],['IMG_2692.jpg','A printed menu at the table'],['IMG_2708.jpg','A table set for a gathering'],['IMG_2726.jpg','A dining table by the window']],action:'Take your seat'},
  {label:'OUR EXPERIENCES',heading:'Made to be<br><em>shared.</em>',description:'A dish takes shape by hand, in the moment before it reaches the table.',body:'Explore photographed dishes and preparations. These images show food, serving pieces and the gestures around each plate.',images:[['IMG_2560.jpg','Small bites on a striped plate'],['IMG_2561.jpg','A bowl finished with greens'],['IMG_2609.jpg','Another view of the plated bites'],['IMG_2623.jpg','A platter of small tastes'],['IMG_2638.jpg','A star shaped serving plate'],['IMG_2673.jpg','A vivid dish in ceramic']],action:'Next seat'},
  {label:'THE PEOPLE',heading:'Care, in<br>every <em>detail.</em>',description:'A hand finishing a plate. Care lives in the little gestures around a meal.',body:'The supplied photographs show hands at work and dishes being finished and served. They offer a glimpse of the care in these small gestures.',images:[['IMG_2586.jpg','Sauce poured over a dish'],['IMG_2659.jpg','A bite finished by hand'],['IMG_2667.jpg','Plates held ready to serve'],['IMG_2701.jpg','A ceramic dish presented in the hands']],action:'Next seat'},
  {label:'THE MOMENTS',heading:'Stay for<br>the <em>stories.</em>',description:'A place is set. A plate is passed. The best part is still to come.',body:'Food and table details suggest the moments around them. These photographs show dishes prepared, arranged and brought to the table.',images:[['IMG_2624.jpg','A bowl ready to share'],['IMG_2627.jpg','A second view of a plated bite'],['IMG_2676.jpg','Small tastes served by hand'],['IMG_2686.jpg','A tasting platter arranged on linen'],['IMG_2716.jpg','Ingredients laid out in preparation']],action:'Next seat'},
  {label:'YOUR EXPERIENCE',heading:'Your table,<br><em>your story.</em>',description:'Tell us what you have in mind and start a conversation with Mesa Soleil.',body:'Every gathering begins with an idea. Share yours with Mesa Soleil and open a conversation about the table you would like to bring together.',images:[['IMG_2611.jpg','A plated dessert'],['IMG_2696.jpg','A closer look at dessert'],['IMG_2744.jpg','Bites arranged on a serving plate']],action:'Start a conversation',contact:true}
];
const photoRoot='assets/photos/';
const canvas=document.querySelector('#table-scene');
const fallback=document.querySelector('#fallback');
const title=document.querySelector('.seat-title');
const seatIndex=document.querySelector('.seat-index');
const seatLabel=document.querySelector('.seat-label');
const description=document.querySelector('.seat-description');
const storyOpen=document.querySelector('.story-open');
const progressBar=document.querySelector('.journey-progress span');
const readout=document.querySelector('.camera-readout');
const storyDialog=document.querySelector('#story-dialog');
const contactDialog=document.querySelector('#contact-dialog');
const storyFeature=document.querySelector('#story-photo');
const storyFeatureCaption=document.querySelector('#story-photo-caption');
const storyThumbnails=document.querySelector('.story-thumbnails');
const toast=document.querySelector('.toast');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let engine=null,activeSeat=0,sceneReady=false,modalScrollY=0,lastReadout=0;

function showSeat(index){activeSeat=index;const story=stories[index];title.innerHTML=story.heading;seatIndex.textContent=String(index+1).padStart(2,'0');seatLabel.textContent=story.label;description.textContent=story.description;storyOpen.innerHTML=`${story.contact?'Plan your table':'Explore this story'} <span aria-hidden="true">↗</span>`}
function setJourneyProgress(progress){const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo({top:clamp(progress,0,1)*max,behavior:'auto'})}
function clamp(n,min,max){return Math.max(min,Math.min(max,n))}
function lockScroll(){modalScrollY=window.scrollY;document.body.classList.add('modal-open')}
function unlockScroll(){document.body.classList.remove('modal-open');window.scrollTo({top:modalScrollY,behavior:'auto'})}
function fillStory(index,selectedPhoto=0,restoreFocus=false){const story=stories[index],photo=story.images[selectedPhoto];document.querySelector('.dialog-seat').textContent=`SEAT ${String(index+1).padStart(2,'0')} / 05 · PHOTO ${String(selectedPhoto+1).padStart(2,'0')} / ${String(story.images.length).padStart(2,'0')}`;document.querySelector('#story-title').innerHTML=story.heading;document.querySelector('.story-text').textContent=story.body;storyFeature.src=photoRoot+photo[0];storyFeature.alt=photo[1];storyFeatureCaption.textContent=photo[1];storyThumbnails.replaceChildren(...story.images.map(([file,caption],i)=>{const button=document.createElement('button');button.type='button';button.className='story-thumbnail';button.dataset.photoIndex=String(i);button.setAttribute('aria-label',`Photograph ${i+1}: ${caption}`);button.setAttribute('aria-pressed',String(i===selectedPhoto));const image=document.createElement('img');image.src=photoRoot+file;image.alt='';image.loading='eager';button.append(image);button.addEventListener('click',()=>{fillStory(index,i,true)});return button}));if(restoreFocus)storyThumbnails.querySelector(`[data-photo-index="${selectedPhoto}"]`)?.focus();document.querySelector('.story-next').textContent=story.action;document.querySelector('.story-next').dataset.contact=story.contact?'true':'false'}
function openStory(index=activeSeat,selectedPhoto=0,fromSeatButton=false){const story=stories[index];if(fromSeatButton&&story.contact){openContact();return}engine?.clearPolaroidHover();fillStory(index,selectedPhoto);lockScroll();storyDialog.showModal()}
function openContact(){lockScroll();contactDialog.showModal()}
function closeDialog(dialog){if(dialog.open)dialog.close();unlockScroll()}

document.querySelector('.story-open').addEventListener('click',()=>openStory(activeSeat,0,true));
document.querySelector('.dialog-close:not(.contact-close)').addEventListener('click',()=>closeDialog(storyDialog));
document.querySelector('.contact-close').addEventListener('click',()=>closeDialog(contactDialog));
storyDialog.addEventListener('click',event=>{if(event.target===storyDialog)closeDialog(storyDialog)});
contactDialog.addEventListener('click',event=>{if(event.target===contactDialog)closeDialog(contactDialog)});
storyDialog.addEventListener('close',unlockScroll);contactDialog.addEventListener('close',unlockScroll);
document.querySelector('.story-next').addEventListener('click',()=>{const contact=document.querySelector('.story-next').dataset.contact==='true';closeDialog(storyDialog);if(contact)openContact();else setJourneyProgress(Math.min(1,(activeSeat+1)/4))});
document.querySelector('.wordmark').addEventListener('click',event=>{event.preventDefault();setJourneyProgress(0)});

document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.currentTarget),subject=`A table with Mesa Soleil — ${form.get('name')}`,body=[`Hello Mesa Soleil,`,'',`My name is ${form.get('name')}.`,`You can reach me at ${form.get('email')}.`,'',form.get('message'),'','Please add Mesa Soleil’s verified contact address before sending.'].join('\r\n'),draft=`To: \r\nSubject: ${subject}\r\n\r\n${body}`;const blob=new Blob([draft],{type:'message/rfc822'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='mesa-soleil-enquiry.eml';link.click();URL.revokeObjectURL(url);closeDialog(contactDialog);toast.textContent='Your note is ready. Open the .eml draft and add Mesa Soleil’s verified email to send it.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5200);event.currentTarget.reset()});

function onScroll(){const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),progress=clamp(window.scrollY/max,0,1);document.documentElement.style.setProperty('--progress',progress);engine?.setTargetProgress(progress);if(!engine)showSeat(clamp(Math.round(progress*4),0,4))}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();

try{
  engine=new MesaPOVEngine(canvas,stories.map(story=>story.images.map(image=>photoRoot+'webgl/'+image[0])),{
    onSeat:showSeat,
    onPhoto:(seat,photoIndex)=>openStory(seat,photoIndex),
    onProgress:(progress,camera)=>{progressBar.style.width=`${progress*100}%`;if(new URLSearchParams(location.search).has('debug')){readout.hidden=false;const now=performance.now();if(now-lastReadout>100){const p=camera.eye;readout.textContent=`CAM ${p.map(v=>v.toFixed(2)).join(' / ')}`;lastReadout=now}}},
    onReady:()=>{sceneReady=true}
  });
  canvas.addEventListener('click',event=>{const hit=engine?.hitPolaroid(event.clientX,event.clientY);if(hit)openStory(hit.seat,hit.photoIndex)});
  canvas.addEventListener('pointermove',event=>{canvas.style.cursor=engine?.hoverPolaroid(event.clientX,event.clientY)?'pointer':'default'});
  canvas.addEventListener('pointerleave',()=>{canvas.style.cursor='default';engine?.clearPolaroidHover()});
  const debugApi={getState:()=>engine.getState(),setProgress:p=>setJourneyProgress(clamp(p,0,1)),setSeat:i=>setJourneyProgress(clamp(i,0,4)/4),setCameraProgress:p=>engine.setTargetProgress(clamp(p,0,1)),hitPlate:(x,y)=>Boolean(engine.hitPolaroid(x,y)),hitPolaroid:(x,y)=>engine.hitPolaroid(x,y),sceneReady:()=>sceneReady};
  window.__mesaPOV=debugApi;window.MesaSoleilDemo=debugApi;
}catch(error){console.error('Mesa Soleil POV scene could not start',error);fallback.hidden=false;storyOpen.disabled=false}

if(new URLSearchParams(location.search).has('debug')){const pre=document.createElement('pre');pre.className='debug-panel';pre.textContent='Loading camera state…';document.body.append(pre);const update=()=>{if(engine){const s=engine.getState();pre.textContent=`Seat ${s.seat} · progress ${s.progress}\nCamera ${s.camera.x}, ${s.camera.y}, ${s.camera.z}\nTable transform ${s.tableTransform}`}requestAnimationFrame(update)};update()}
