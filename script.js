// STELLA.exe — interactive portfolio features. Edit the project data below to swap copy and assets.
const projectData = {
  dancer: {title:'The Little Dancer', category:'2D CHARACTER ANIMATION', description:'A full-body character movement loop, bringing a tiny personality to life one frame at a time.', tags:['2D Motion','Character Design','Loop'], video:'assets/video1.mp4', placeholder:'THE LITTLE DANCER'},
  blink: {title:'Blink Test', category:'MOTION GRAPHICS', description:'An articulated character study with joint movement and a blink that gives this little face a life of its own.', tags:['2D Motion','Animation','Character Study'], video:'assets/video2.mp4', placeholder:'BLINK TEST'},
  aesthetic: {title:'The Aesthetic Cut', category:'WEB DESIGN & INTERACTIVE CONCEPT', description:'A mood-based movie and series discovery platform. Every screen is a doorway to curated Spotify playlists and Pinterest moodboards.', tags:['UI/UX','Curated Media','Interactive Web'], images:['assets/aesthetic-cut-1.jpg','assets/aesthetic-cut-2.jpg','assets/aesthetic-cut-3.jpg'], placeholder:'THE AESTHETIC CUT'},
  antidesign: {title:'Personal Brand Anti-Design Portfolio', category:'PERSONAL BRAND · WEB', description:'A scrapbook-style corner of the internet built from fuchsia, black, cream, and a joyful disregard for perfectly straight lines.', tags:['Web Design','Anti-design','Personal Brand'], images:['assets/antidesign-1.jpg'], placeholder:'NOT YOUR AVERAGE PORTFOLIO'},
  matcha: {title:'Strawberry Matcha Template Kit', category:'SOCIAL MEDIA & DIGITAL PRODUCTS', description:'A sweet-and-green set of carousel posts and four-pic story layouts for creators, content makers and digital storefronts.', tags:['Instagram','TikTok','Digital Product'], images:['assets/tiktok-1.jpg','assets/tiktok-2.jpg','assets/tiktok-3.jpg'], placeholder:'STRAWBERRY + MATCHA CLUB'},
  seminar: {title:'AI in e-Government University Seminar', category:'EDITORIAL · EVENT DESIGN', description:'A bilingual Greek and English program for an academic AI seminar, with event schedules, speaker lineup and digital promotional booklet.', tags:['Editorial','Event Design','Greek / English'], images:['assets/imerida-1.jpg','assets/imerida-2.jpg'], placeholder:'AI IN e-GOV', language:true},
  recipes: {title:'Greek Christmas Recipes & Traditions', category:'ILLUSTRATED EDITORIAL BOOKLET', description:'A cozy illustrated 11-page guide to Greek Christmas recipes and cultural traditions. Flip through a few favorite spreads.', tags:['Illustration','Editorial','11 Pages'], images:['assets/recipes-1.jpg','assets/recipes-2.jpg'], placeholder:'ΧΡΙΣΤΟΥΓΕΝΝΑ AT THE TABLE'}
};

const modal = document.querySelector('#projectModal');
const stage = document.querySelector('#galleryStage');
const title = document.querySelector('#modalTitle');
const category = document.querySelector('#modalCategory');
const description = document.querySelector('#modalDescription');
const tags = document.querySelector('#modalTags');
const count = document.querySelector('#carouselCount');
const fileName = document.querySelector('#modalFileName');
const videoControls = document.querySelector('#videoControls');
const languageToggle = document.querySelector('#languageToggle');
let currentProject = null;
let currentSlide = 0;
let modalVideo = null;
let languageIsGreek = false;

function renderSlide() {
  if (!currentProject) return;
  const item = currentProject.data;
  stage.replaceChildren();
  if (item.video) {
    const video = document.createElement('video');
    video.src = item.video;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.controls = false;
    video.className = 'modal-preview-video';
    video.style.cssText = 'width:100%;height:100%;min-height:310px;object-fit:contain;background:#191719';
    video.addEventListener('error', () => showPlaceholder(stage, item.placeholder, 'Add your video to ' + item.video));
    stage.append(video);
    modalVideo = video;
    videoControls.hidden = false;
  } else {
    modalVideo = null;
    videoControls.hidden = true;
    const src = item.images[currentSlide];
    const image = document.createElement('img');
    image.src = src;
    image.alt = `${item.title} preview ${currentSlide + 1}`;
    image.addEventListener('load', () => image.classList.add('image-loaded'));
    image.addEventListener('error', () => {
      image.remove();
      showPlaceholder(stage, item.placeholder, `Add ${src} to your assets folder`);
    });
    stage.append(image);
    if (!item.language) showPlaceholder(stage, item.placeholder, `Preview ${String(currentSlide + 1).padStart(2, '0')}`);
  }
  count.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(item.images?.length || 1).padStart(2, '0')}`;
  document.querySelector('#videoPlay').textContent = 'Ⅱ PAUSE';
  document.querySelector('#videoSpeed').dataset.speed = '1';
  document.querySelector('#videoSpeed').textContent = 'SPEED 1×';
}
function showPlaceholder(container, text, small) {
  const placeholder = document.createElement('div');
  placeholder.className = 'gallery-placeholder';
  const heading = document.createElement('span'); heading.textContent = text;
  const note = document.createElement('small'); note.textContent = small;
  placeholder.append(heading, note);
  container.replaceChildren(placeholder);
}
function openProject(key) {
  const data = projectData[key];
  if (!data) return;
  currentProject = {key, data}; currentSlide = 0; languageIsGreek = false;
  title.textContent = data.title;
  category.textContent = data.category;
  description.textContent = data.description;
  fileName.textContent = `${key.toUpperCase()}.exe`;
  tags.replaceChildren(...data.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
  languageToggle.hidden = !data.language;
  languageToggle.textContent = 'GR / EN';
  renderSlide();
  if (!modal.open) modal.showModal();
}
function stepSlide(amount) {
  if (!currentProject?.data.images?.length) return;
  const length = currentProject.data.images.length;
  currentSlide = (currentSlide + amount + length) % length;
  renderSlide();
}
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => openProject(card.dataset.project));
  card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(card.dataset.project); } });
});
document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
modal.addEventListener('close', () => { if (modalVideo) modalVideo.pause(); });
document.querySelector('.carousel-prev').addEventListener('click', () => stepSlide(-1));
document.querySelector('.carousel-next').addEventListener('click', () => stepSlide(1));
document.querySelector('.gallery-left').addEventListener('click', () => stepSlide(-1));
document.querySelector('.gallery-right').addEventListener('click', () => stepSlide(1));
document.querySelector('#videoPlay').addEventListener('click', event => {
  if (!modalVideo) return;
  if (modalVideo.paused) { modalVideo.play(); event.currentTarget.textContent = 'Ⅱ PAUSE'; }
  else { modalVideo.pause(); event.currentTarget.textContent = '▶ PLAY'; }
});
document.querySelector('#videoSpeed').addEventListener('click', event => {
  if (!modalVideo) return;
  const next = event.currentTarget.dataset.speed === '1' ? '1.5' : '1';
  modalVideo.playbackRate = Number(next);
  event.currentTarget.dataset.speed = next;
  event.currentTarget.textContent = `SPEED ${next}×`;
});
document.querySelector('#languageToggle').addEventListener('click', event => {
  languageIsGreek = !languageIsGreek;
  event.currentTarget.textContent = languageIsGreek ? 'EN / GR' : 'GR / EN';
  description.textContent = languageIsGreek
    ? 'Δίγλωσσο πρόγραμμα για ακαδημαϊκή ημερίδα με θέμα την τεχνητή νοημοσύνη, με ωρολόγιο πρόγραμμα, ομιλητές και ψηφιακό ενημερωτικό φυλλάδιο.'
    : currentProject.data.description;
});
document.addEventListener('keydown', event => {
  if (!modal.open) return;
  if (event.key === 'ArrowRight') stepSlide(1);
  if (event.key === 'ArrowLeft') stepSlide(-1);
});

// Project category tabs filter whole sections and keep keyboard state in sync.
document.querySelectorAll('.folder-tab').forEach(tab => tab.addEventListener('click', () => {
  const filter = tab.dataset.filter;
  document.querySelectorAll('.folder-tab').forEach(button => { const active = button === tab; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
  document.querySelectorAll('.project-group').forEach(group => group.classList.toggle('is-hidden', filter !== 'all' && group.dataset.category !== filter));
}));

// Sticker pointer dragging works for mouse, pen and touch. Dragging starts only on the stickers.
document.querySelectorAll('.drag-sticker').forEach(sticker => {
  let dragging = false, offsetX = 0, offsetY = 0;
  sticker.addEventListener('pointerdown', event => {
    dragging = true;
    const rect = sticker.getBoundingClientRect();
    offsetX = event.clientX - rect.left; offsetY = event.clientY - rect.top;
    sticker.setPointerCapture(event.pointerId);
    sticker.style.position = 'fixed'; sticker.style.left = `${rect.left}px`; sticker.style.top = `${rect.top}px`; sticker.style.right = 'auto'; sticker.style.bottom = 'auto';
    sticker.style.zIndex = '40'; sticker.style.cursor = 'grabbing';
  });
  sticker.addEventListener('pointermove', event => {
    if (!dragging) return;
    const x = Math.max(0, Math.min(window.innerWidth - sticker.offsetWidth, event.clientX - offsetX));
    const y = Math.max(0, Math.min(window.innerHeight - sticker.offsetHeight, event.clientY - offsetY));
    sticker.style.left = `${x}px`; sticker.style.top = `${y}px`;
  });
  const release = () => { dragging = false; sticker.style.cursor = 'grab'; };
  sticker.addEventListener('pointerup', release); sticker.addEventListener('pointercancel', release);
});

// Character cards make a little hello when clicked or hovered.
document.querySelectorAll('.character-card').forEach(card => {
  const say = () => { card.classList.add('show-speech','is-bouncing'); card.querySelector('.speech-bubble').textContent = card.dataset.speech; window.setTimeout(() => card.classList.remove('is-bouncing'), 600); window.setTimeout(() => card.classList.remove('show-speech'), 2400); };
  card.addEventListener('click', say); card.addEventListener('mouseenter', say);
});

// Hide broken/missing local video sources and use the built-in designed fallback.
document.querySelectorAll('video').forEach(video => video.addEventListener('error', () => video.setAttribute('data-failed','true')));
// Gallery image placeholders are shown if an image hasn't been uploaded yet; loaded thumbnails reveal the real art.
document.querySelectorAll('.img-visual img').forEach(image => {
  image.addEventListener('load', () => image.classList.add('image-loaded'));
  image.addEventListener('error', () => image.classList.remove('image-loaded'));
});

// Vibe toggle remembers the visitor's choice for this browser.
const vibeSwitch = document.querySelector('#vibeSwitch');
if (localStorage.getItem('stella-vibe') === 'cyber') { document.body.classList.add('cyber-mode'); vibeSwitch.setAttribute('aria-pressed','true'); vibeSwitch.querySelector('.switch-label').textContent = 'VIBE: CYBER'; }
vibeSwitch.addEventListener('click', () => {
  const cyber = document.body.classList.toggle('cyber-mode');
  vibeSwitch.setAttribute('aria-pressed', String(cyber));
  vibeSwitch.querySelector('.switch-label').textContent = cyber ? 'VIBE: CYBER' : 'VIBE: PINK';
  localStorage.setItem('stella-vibe', cyber ? 'cyber' : 'pink');
});

// Obsession tabs update the bento widget without a page reload.
const obsessions = {
  movies: ['🎬','COMFORT CINEMA','Offbeat coming-of-age, dreamy sets & a little plot twist.'],
  music: ['🎧','ON REPEAT','Shimmery pop, nostalgic synths & songs for the bus-window stare.'],
  visuals: ['🪩','EYE CANDY','Chrome type, flash photos, imperfect grids & happy accidents.']
};
document.querySelectorAll('.obsession-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.obsession-tab').forEach(button => { const active = button === tab; button.classList.toggle('active',active); button.setAttribute('aria-selected',String(active)); });
  const [emoji, heading, text] = obsessions[tab.dataset.obsession];
  document.querySelector('.obsession-emoji').textContent = emoji;
  document.querySelector('.obsession-content strong').textContent = heading;
  document.querySelector('.obsession-content p').textContent = text;
}));

// Clipboard API with a fallback for older browsers and a brief toast.
const toast = document.querySelector('#toast');
document.querySelector('#copyEmail').addEventListener('click', async event => {
  const email = event.currentTarget.dataset.email;
  try { await navigator.clipboard.writeText(email); }
  catch { const input = document.createElement('textarea'); input.value = email; input.style.position = 'fixed'; input.style.opacity = '0'; document.body.append(input); input.select(); document.execCommand('copy'); input.remove(); }
  toast.textContent = '✳ COPIED TO CLIPBOARD!'; toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
});
