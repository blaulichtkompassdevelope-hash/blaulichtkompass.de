const clips = Array.from(document.querySelectorAll('.loop-tile video'));
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const viewer = document.querySelector('#preview');
let motionEnabled = !reduced.matches;
let inView = true;
let playing = false;
function updateClips(){
  const shouldPlay = motionEnabled && inView && !document.hidden && !viewer.open;
  if (playing !== shouldPlay) {
    playing = shouldPlay;
    for(const clip of clips){
      if (shouldPlay) {
        clip.muted = true;
        clip.play().catch(() => { /* Keep the poster when autoplay is unavailable. */ });
      } else {
        clip.pause();
      }
    }
  }
  motion.textContent = motionEnabled ? 'Clips pausieren' : 'Clips abspielen';
  motion.setAttribute('aria-pressed',String(motionEnabled));
}
motion.hidden = false;
motion.addEventListener('click',()=>{motionEnabled=!motionEnabled;updateClips();});
document.addEventListener('visibilitychange',updateClips);
reduced.addEventListener('change',()=>{motionEnabled=!reduced.matches;updateClips();});
if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updateClips();},{threshold:0.1});
  observer.observe(document.querySelector('.clip-grid'));
}
updateClips();
if(viewer.showModal){
  const img = viewer.querySelector('img');
  for(const link of document.querySelectorAll('.enlarge')){
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      viewer.querySelector('strong').textContent=link.dataset.title;
      img.src=link.href;
      img.alt=link.querySelector('img')?.alt||link.dataset.title;
      viewer.showModal();
      updateClips();
    });
  }
  viewer.querySelector('button').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close();});
  viewer.addEventListener('close',updateClips);
}
