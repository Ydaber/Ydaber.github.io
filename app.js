const modal = document.querySelector('#project-modal');
const modalContent = document.querySelector('#modal-content');
const home = document.querySelector('.intro');
const about = document.querySelector('#about');
const videoPanel = document.querySelector('#video');
const homeHeroMedia = document.querySelector('#home-hero-media');
const homeProject = document.querySelector('#home-project');
const homeIndex = document.querySelector('#home-index');
const homeTotal = document.querySelector('#home-total');
const projectList = document.querySelector('#home-project-list');
const videoProjects = projects.filter(project => project.mediaType === 'video');
let activeProject = projects[0];
let visibleProjects = [];
let activeIndex = 0;
let carouselTimer;
let selectedCategory = 'all';
const mobileViewport = window.matchMedia('(max-width: 650px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelector('#year').textContent = new Date().getFullYear();

function selectProject(project, index) {
  activeProject = project;
  activeIndex = index;
  const img = document.createElement('img');
  img.src = project.cover;
  img.alt = project.alt;
  homeHeroMedia.replaceChildren(img);
  homeProject.textContent = project.title;
  homeIndex.textContent = String(index + 1).padStart(2, '0');
  projectList.querySelectorAll('button').forEach((button, i) => button.classList.toggle('active', i === index));
}

function restartCarousel() {
  clearInterval(carouselTimer);
  if (!mobileViewport.matches || reducedMotion.matches || document.hidden || modal.open || home.hidden || visibleProjects.length < 2) return;
  carouselTimer = setInterval(() => {
    const next = (activeIndex + 1) % visibleProjects.length;
    selectProject(visibleProjects[next], next);
  }, 5000);
}

function showProject(project) {
  const asset = project.mediaType === 'video' ? `<video controls playsinline poster="${project.cover}"><source src="${project.media}"></video>` : `<img src="${project.media || project.cover}" alt="${project.alt}">`;
  const gallery = project.gallery ? `<section class="gallery" aria-label="${project.title} image gallery">${project.gallery.map((image, i) => `<img src="${image}" loading="lazy" alt="${project.alt} — image ${i + 1}">`).join('')}</section>` : '';
  modalContent.innerHTML = `<div class="modal-media">${asset}</div><section class="modal-detail"><span>[ ${project.id} ]</span><div><h2>${project.title}</h2><p>${project.description}</p><div class="modal-meta"><span>CLIENT — ${project.client}</span><span>YEAR — ${project.year}</span><span>${project.material}</span></div></div></section>${gallery}`;
  modal.showModal();
  restartCarousel();
}

function renderProjectList(items) {
visibleProjects = items;
projectList.replaceChildren();
homeTotal.textContent = String(items.length).padStart(2, '0');
document.querySelector('#home-empty').hidden = items.length > 0;
document.querySelector('#home-view').hidden = items.length === 0;
items.forEach((project, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  const number = document.createElement('span'); number.className = 'row-number'; number.textContent = String(index + 1).padStart(2, '0');
  const name = document.createElement('strong'); name.textContent = project.title;
  const category = document.createElement('span'); category.className = 'row-category'; category.textContent = project.category;
  const year = document.createElement('span'); year.className = 'row-year'; year.textContent = project.year;
  button.append(number, name, category, year);
  button.addEventListener('mouseenter', () => { if (!mobileViewport.matches) selectProject(project, index); });
  button.addEventListener('focus', () => { if (!mobileViewport.matches) selectProject(project, index); });
  button.addEventListener('click', () => { selectProject(project, index); showProject(project); });
  projectList.appendChild(button);
});
if (items.length) selectProject(items[0], 0);
else { homeProject.textContent = ''; homeIndex.textContent = '00'; }
restartCarousel();
}
document.querySelector('#home-view').addEventListener('click', () => { if (activeProject) showProject(activeProject); });

const videoList = document.querySelector('#video-list');
document.querySelector('#video-empty').hidden = videoProjects.length > 0;
videoProjects.forEach(project => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${project.id}  ${project.title} ↗`;
  button.addEventListener('click', () => showProject(project));
  videoList.appendChild(button);
});

function navigate() {
  const route = location.hash === '#video' ? 'video' : location.hash === '#about' ? 'about' : 'work';
  home.hidden = route === 'about';
  videoPanel.hidden = true;
  about.hidden = route !== 'about';
  if (route !== 'about') {
    const source = route === 'video' ? videoProjects : projects;
    const filtered = selectedCategory === 'all' ? source : source.filter(project => (project.projectCategory || 'other') === selectedCategory);
    document.querySelector('#home-empty').textContent = route === 'video' && !videoProjects.length ? 'VIDEO WORK COMING SOON' : 'NO PROJECTS IN THIS CATEGORY YET';
    renderProjectList(filtered);
  }
  else restartCarousel();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
document.querySelectorAll('#project-filters button').forEach(button => button.addEventListener('click', () => {
  selectedCategory = button.dataset.category;
  document.querySelectorAll('#project-filters button').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  navigate();
}));
navigate();
document.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('close', () => { modalContent.innerHTML = ''; restartCarousel(); });
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
mobileViewport.addEventListener('change', restartCarousel);
reducedMotion.addEventListener('change', restartCarousel);
document.addEventListener('visibilitychange', restartCarousel);
