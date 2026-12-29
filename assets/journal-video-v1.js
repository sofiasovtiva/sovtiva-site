/* Loads the YouTube player only after the reader presses play. Without JavaScript the cover links to the video. */
document.querySelectorAll('.watch-player[data-yt]').forEach(link=>{
 link.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const frame=document.createElement('iframe'),box=document.createElement('div');
  frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(link.dataset.yt)+'?autoplay=1&playsinline=1&rel=0';
  frame.title=link.dataset.title;
  frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allowFullscreen=true;
  box.className='watch-player';
  box.append(link.querySelector('img'),frame);
  link.replaceWith(box);
  frame.focus();
 });
});
