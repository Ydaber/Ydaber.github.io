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
const stillProjects = projects.filter(project => project.mediaType !== 'video');
const videoProjects = projects.filter(project => project.mediaType === 'video');
let activeProject = stillProjects[0];

document.querySelector('#year').textContent = new Date().getFullYear();
homeTotal.textContent = String(stillProjects.length).padStart(2, '0');

function selectProject(project, index) {
  activeProject = project;
  const img = document.createElement('img');
  img.src = project.cover;
  img.alt = project.alt;
  homeHeroMedia.replaceChildren(img);
  homeProject.textContent = project.title;
  homeIndex.textContent = String(index + 1).padStart(2, '0');
  projectList.querySelectorAll('button').forEach((button, i) => button.classList.toggle('active', i === index));
}

function showProject(project) {
  const asset = project.mediaType === 'video' ? `<video controls playsinline poster="${project.cover}"><source src="${project.media}"></video>` : `<img src="${project.media || project.cover}" alt="${project.alt}">`;
  const gallery = project.gallery ? `<section class="gallery" aria-label="${project.title} image gallery">${project.gallery.map((image, i) => `<img src="${image}" loading="lazy" alt="${project.alt} — image ${i + 1}">`).join('')}</section>` : '';
  modalContent.innerHTML = `<div class="modal-media">${asset}</div><section class="modal-detail"><span>[ ${project.id} ]</span><div><h2>${project.title}</h2><p>${project.description}</p><div class="modal-meta"><span>CLIENT — ${project.client}</span><span>YEAR — ${project.year}</span><span>${project.material}</span></div></div></section>${gallery}`;
  modal.showModal();
}

stillProjects.forEach((project, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${String(index + 1).padStart(2, '0')}  ${project.title}`;
  button.addEventListener('mouseenter', () => selectProject(project, index));
  button.addEventListener('focus', () => selectProject(project, index));
  button.addEventListener('click', () => { selectProject(project, index); showProject(project); });
  projectList.appendChild(button);
});
if (activeProject) selectProject(activeProject, 0);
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
  home.hidden = route !== 'work';
  videoPanel.hidden = route !== 'video';
  about.hidden = route !== 'about';
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
navigate();
document.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('close', () => { modalContent.innerHTML = ''; });
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
