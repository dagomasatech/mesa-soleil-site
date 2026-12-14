import {MesaPOVEngine} from './pov-engine.js?v=20261214-3photos';

const stories=[
  {
    label:'HOME',
    heading:'A table full of<br><em>stories.</em>',
    description:'From intimate dinners to creative gatherings, we bring people together through thoughtful food, meaningful details and experiences worth remembering.',
    openLabel:'Discover Mesa Soleil',
    action:'Explore Experiences',
    body:[
      {text:'We believe the best experiences go beyond what is on the plate. They live in the atmosphere, the conversations, the unexpected details and the people who share them.'},
      {heading:'GOOD FOOD. GOOD PEOPLE. MEANINGFUL MOMENTS',text:'Good food. Good people. Meaningful moments.'}
    ],
    images:[['IMG_2563.jpg','Menus and a place setting'],['IMG_2692.jpg','A printed menu at the table'],['IMG_2708.jpg','A table set for a gathering'],['IMG_2726.jpg','A dining table by the window']]
  },
  {
    label:'EXPERIENCES',
    heading:'Authentic Mediterranean<br><em>flavor in every corner of your table.</em>',
    description:'At Mesa Soleil, we turn every gathering into a celebration of the senses.',
    openLabel:'More Info',
    action:'Meet the team',
    body:[
      {text:'At Mesa Soleil, we turn every gathering into a celebration of the senses. From business catering to intimate private dinners in Mallorca, we curate artisanal atmospheres where gastronomy and design converge, telling unforgettable stories under the warm Mediterranean sun. Every detail is crafted to evoke joy and connection.'},
      {heading:'FAMILY STYLE DINNER',text:'A dining experience designed to bring people together around the table. Seasonal ingredients, thoughtfully crafted dishes, and generous platters served to share create a warm, relaxed atmosphere where food becomes the centre of every gathering. Perfect for intimate dinners, celebrations, and memorable moments with family and friends.'},
      {heading:'CULINARY POP-UPS & COLLABORATIONS',text:'A unique project featuring creative food pop-ups and unexpected gatherings that bring communities together around great culinary experiences.'},
      {heading:'FAMILY MEAL PREP',text:'A personalized meal preparation service designed to make everyday dining effortless. We create fresh, balanced, and flavourful meals tailored to your lifestyle, preferences, and dietary needs. From weekly menus to carefully prepared dishes ready to enjoy, we bring the comfort of homemade cooking to your daily routine, giving you more time to enjoy what matters most.'},
      {heading:'BUFFET',text:'A thoughtfully curated buffet designed to bring people together through good food and effortless hospitality. Featuring seasonal ingredients, beautifully presented dishes, and a variety of flavours, each menu is tailored to the occasion and your guests. From intimate gatherings to larger celebrations, we create a relaxed and memorable dining experience where everyone can enjoy food at their own pace.'},
      {heading:'UNFORGETTABLE TIMES',text:'We bring the vibrant Mediterranean essence to your table, creating artisanal gastronomic experiences designed to remain forever in your most cherished memories.'}
    ],
    images:[['IMG_2560.jpg','Small bites on a striped plate'],['IMG_2561.jpg','A bowl finished with greens'],['IMG_2609.jpg','Another view of the plated bites'],['IMG_2623.jpg','A platter of small tastes'],['IMG_2638.jpg','A star shaped serving plate'],['IMG_2673.jpg','A vivid dish in ceramic']]
  },
  {
    label:'ABOUT',
    heading:'About',
    description:'A project built with intention, curiosity and a genuine love for what we do.',
    openLabel:'Meet the team',
    action:'Meaningful Moments',
    body:[
      {text:'Mesa Soleil was born from a shared desire to build something meaningful. After years in hospitality, we wanted to create a project that reflected our own way of seeing food, bringing people together and creating memorable experiences.'},
      {text:'Rooted in our passion for cooking and the human connections that happen around a table, Mesa Soleil is our way of turning that dream into reality. Based in Mallorca, we are creating a space where food, people and creativity come together naturally.'},
      {heading:'LÉANE VAN HEMELRYCK · F&B MANAGEMENT AND EVENTS',text:'With an academic background in International Business, Tourism and Hospitality Management, Leane brings a global perspective and a strong passion for creating meaningful gastronomic experiences. She holds a Bachelor’s degree from Vatel International Business School in Madrid and a Master’s degree in International Tourism Management from EAE Business School. Her experience in Michelin-starred restaurants, combined with her background as a Junior Events Coordinator and Consultant, has allowed her to develop expertise in planning and managing a wide range of events, including product launches, culinary workshops, private dinners, corporate cocktail receptions, and cooking courses. At Mesa Soleil, she combines strategic vision, meticulous organisation and a genuine love for gastronomy to create thoughtful experiences where people, food and atmosphere come together naturally.'},
      {heading:'GIANLUCA FUCHSLOCHER · CHEF & CULINARY DIRECTION',text:'With a career in gastronomy beginning at the age of 16, Gianluca has developed his culinary expertise across Chile, Canary Islands, Madrid and Mallorca. His experience spans professional kitchens, private chef services and pastry, including working alongside a Michelin-starred chef. Driven by a passion for design, wine and visual storytelling, he has also created social experiences ranging from fashion campaign launches and pop-ups to intimate gastronomic gatherings. At Mesa Soleil, Gianluca brings together culinary craftsmanship and creative direction, shaping distinctive experiences where gastronomy, design and atmosphere come together.'}
    ],
    images:[['IMG_2586.jpg','A dish being finished by hand'],['IMG_2659.jpg','A bite finished by hand'],['IMG_2667.jpg','Plates held ready to serve'],['IMG_2701.jpg','A ceramic dish presented in the hands']]
  },
  {
    label:'MEANINGFUL MOMENTS',
    heading:'Good food.<br>Good people.<br><em>Meaningful moments.</em>',
    description:'We believe the best experiences go beyond what is on the plate.',
    openLabel:'More Info',
    action:'Book Us',
    body:[
      {text:'They live in the atmosphere, the conversations, the unexpected details and the people who share them.'},
      {text:'From family dinners to creative gatherings, thoughtful food and a considered setting make room for the moments worth remembering.'}
    ],
    images:[['IMG_2624.jpg','A bowl ready to share'],['IMG_2627.jpg','A second view of a plated bite'],['IMG_2676.jpg','Small tastes served by hand'],['IMG_2686.jpg','A tasting platter arranged on linen'],['IMG_2716.jpg','Ingredients laid out in preparation']]
  },
  {
    label:'CONTACT',
    heading:'Your table,<br><em>your story.</em>',
    description:'Tell us about your gathering in Mallorca.',
    openLabel:'Book Us',
    action:'Book Us',
    body:[
      {heading:'GOOD FOOD. GOOD PEOPLE. MEANINGFUL MOMENTS',text:'For private dining, family-style dinners, culinary pop-ups, family meal prep, buffet and catering, get in touch with Mesa Soleil.'},
      {heading:'MALLORCA, ISLAS BALEARES',text:'info@mesasoleil.com · +34 634 449 683'}
    ],
    images:[['IMG_2611.jpg','A plated dessert'],['IMG_2696.jpg','A closer look at dessert'],['IMG_2744.jpg','Bites arranged on a serving plate']],
    contact:true
  }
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
const storyText=document.querySelector('.story-text');
const toast=document.querySelector('.toast');
let engine=null,activeSeat=0,sceneReady=false,modalScrollY=0,lastReadout=0;

function showSeat(index){
  activeSeat=index;
  const story=stories[index];
  title.innerHTML=story.heading;
  seatIndex.textContent=String(index+1).padStart(2,'0');
  seatLabel.textContent=story.label;
  description.textContent=story.description;
  storyOpen.innerHTML=story.openLabel+' <span aria-hidden="true">↗</span>';
  document.querySelectorAll('.site-nav [data-seat]').forEach(link=>{
    if(Number(link.dataset.seat)===index)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
}
function setJourneyProgress(progress){
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  window.scrollTo({top:clamp(progress,0,1)*max,behavior:'auto'});
}
function clamp(n,min,max){return Math.max(min,Math.min(max,n))}
function lockScroll(){modalScrollY=window.scrollY;document.body.classList.add('modal-open')}
function unlockScroll(){document.body.classList.remove('modal-open');window.scrollTo({top:modalScrollY,behavior:'auto'})}
function renderStoryBody(blocks){
  storyText.replaceChildren(...blocks.map(block=>{
    const section=document.createElement('section');
    section.className='story-section';
    if(block.heading){
      const heading=document.createElement('h3');
      heading.textContent=block.heading;
      section.append(heading);
    }
    const paragraph=document.createElement('p');
    paragraph.textContent=block.text;
    section.append(paragraph);
    return section;
  }));
}
function fillStory(index,selectedPhoto=0,restoreFocus=false){
  const story=stories[index],photo=story.images[selectedPhoto];
  document.querySelector('.dialog-seat').textContent=story.label;
  document.querySelector('.story-kicker').textContent=story.label==='HOME'?'A TABLE FULL OF STORIES':story.label;
  document.querySelector('#story-title').innerHTML=story.heading;
  renderStoryBody(story.body);
  storyFeature.src=photoRoot+photo[0];
  storyFeature.alt=photo[1];
  storyFeatureCaption.textContent=photo[1];
  storyThumbnails.replaceChildren(...story.images.map(([file,caption],i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='story-thumbnail';
    button.dataset.photoIndex=String(i);
    button.setAttribute('aria-label','Photograph '+(i+1)+': '+caption);
    button.setAttribute('aria-pressed',String(i===selectedPhoto));
    const image=document.createElement('img');
    image.src=photoRoot+file;
    image.alt='';
    image.loading='eager';
    button.append(image);
    button.addEventListener('click',()=>fillStory(index,i,true));
    return button;
  }));
  if(restoreFocus)storyThumbnails.querySelector('[data-photo-index="'+selectedPhoto+'"]')?.focus();
  document.querySelector('.story-next').innerHTML=story.action+' <span aria-hidden="true">→</span>';
  document.querySelector('.story-next').dataset.contact=story.contact?'true':'false';
}
function openStory(index=activeSeat,selectedPhoto=0,fromSeatButton=false){
  const story=stories[index];
  if(fromSeatButton&&story.contact){openContact();return}
  engine?.clearPolaroidHover();
  fillStory(index,selectedPhoto);
  lockScroll();
  storyDialog.showModal();
}
function openContact(){lockScroll();contactDialog.showModal()}
function closeDialog(dialog){if(dialog.open)dialog.close();unlockScroll()}
function showToast(message){
  toast.textContent=message;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),5200);
}

document.querySelector('.story-open').addEventListener('click',()=>openStory(activeSeat,0,true));
document.querySelector('.dialog-close:not(.contact-close)').addEventListener('click',()=>closeDialog(storyDialog));
document.querySelector('.contact-close').addEventListener('click',()=>closeDialog(contactDialog));
storyDialog.addEventListener('click',event=>{if(event.target===storyDialog)closeDialog(storyDialog)});
contactDialog.addEventListener('click',event=>{if(event.target===contactDialog)closeDialog(contactDialog)});
storyDialog.addEventListener('close',unlockScroll);
contactDialog.addEventListener('close',unlockScroll);
document.querySelectorAll('[data-seat]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    setJourneyProgress(Number(link.dataset.seat)/4);
  });
});
document.querySelectorAll('[data-open-contact]').forEach(button=>button.addEventListener('click',openContact));
document.querySelector('.story-next').addEventListener('click',()=>{
  const shouldContact=document.querySelector('.story-next').dataset.contact==='true';
  closeDialog(storyDialog);
  if(shouldContact)openContact();
  else setJourneyProgress(Math.min(1,(activeSeat+1)/4));
});

function downloadEmailDraft(subject,body,filename,message){
  const draft='To: info@mesasoleil.com\r\nSubject: '+subject+'\r\n\r\n'+body;
  const blob=new Blob([draft],{type:'message/rfc822'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  showToast(message);
}
document.querySelector('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const service=form.get('service_type');
  const body=[
    'Hello Mesa Soleil,',
    '',
    'My name is '+form.get('first_name')+' '+form.get('last_name')+'.',
    'You can reach me at '+form.get('email')+'.',
    'Event date: '+form.get('event_date'),
    'Phone: '+(form.get('phone')||'Not provided'),
    'Service type: '+service,
    '',
    form.get('message')
  ].join('\r\n');
  downloadEmailDraft('Mesa Soleil enquiry — '+service,body,'mesa-soleil-enquiry.eml','Your email draft is ready to review and send to info@mesasoleil.com.');
  closeDialog(contactDialog);
  event.currentTarget.reset();
});
document.querySelector('#invite-form').addEventListener('submit',event=>{
  event.preventDefault();
  const email=new FormData(event.currentTarget).get('invite_email');
  const body=['Hello Mesa Soleil,','','Please add '+email+' to the Mesa Soleil invitation list.'].join('\r\n');
  downloadEmailDraft('Mesa Soleil invitations',body,'mesa-soleil-invitations.eml','Your invitation request is ready to review and send.');
  event.currentTarget.reset();
});

function onScroll(){
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  const progress=clamp(window.scrollY/max,0,1);
  document.documentElement.style.setProperty('--progress',progress);
  engine?.setTargetProgress(progress);
  if(!engine)showSeat(clamp(Math.round(progress*4),0,4));
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
onScroll();

try{
  engine=new MesaPOVEngine(canvas,stories.map(story=>story.images.map(image=>photoRoot+'webgl/'+image[0])),{
    onSeat:showSeat,
    onPhoto:(seat,photoIndex)=>openStory(seat,photoIndex),
    onProgress:(progress,camera)=>{
      progressBar.style.width=(progress*100)+'%';
      if(new URLSearchParams(location.search).has('debug')){
        readout.hidden=false;
        const now=performance.now();
        if(now-lastReadout>100){
          const p=camera.eye;
          readout.textContent='CAM '+p.map(v=>v.toFixed(2)).join(' / ');
          lastReadout=now;
        }
      }
    },
    onReady:()=>{sceneReady=true}
  });
  canvas.addEventListener('click',event=>{
    const hit=engine?.hitPolaroid(event.clientX,event.clientY);
    if(hit)openStory(hit.seat,hit.photoIndex);
  });
  canvas.addEventListener('pointermove',event=>{
    canvas.style.cursor=engine?.hoverPolaroid(event.clientX,event.clientY)?'pointer':'default';
  });
  canvas.addEventListener('pointerleave',()=>{
    canvas.style.cursor='default';
    engine?.clearPolaroidHover();
  });
  const debugApi={
    getState:()=>engine.getState(),
    setProgress:p=>setJourneyProgress(clamp(p,0,1)),
    setSeat:i=>setJourneyProgress(clamp(i,0,4)/4),
    setCameraProgress:p=>engine.setTargetProgress(clamp(p,0,1)),
    hitPlate:(x,y)=>Boolean(engine.hitPolaroid(x,y)),
    hitPolaroid:(x,y)=>engine.hitPolaroid(x,y),
    sceneReady:()=>sceneReady
  };
  window.__mesaPOV=debugApi;
  window.MesaSoleilDemo=debugApi;
}catch(error){
  console.error('Mesa Soleil POV scene could not start',error);
  fallback.hidden=false;
  storyOpen.disabled=false;
}

if(new URLSearchParams(location.search).has('debug')){
  const pre=document.createElement('pre');
  pre.className='debug-panel';
  pre.textContent='Loading camera state…';
  document.body.append(pre);
  const update=()=>{
    if(engine){
      const state=engine.getState();
      pre.textContent='Seat '+state.seat+' · progress '+state.progress+'\nCamera '+state.camera.x+', '+state.camera.y+', '+state.camera.z+'\nTable transform '+state.tableTransform;
    }
    requestAnimationFrame(update);
  };
  update();
}
