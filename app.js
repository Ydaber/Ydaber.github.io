// Sort newest work first; projects without a precise date keep their original order within the year.
const projectDate = project => project.sortDate || (/^\d{4}$/.test(project.year) ? project.year + '-01-01' : '');
projects.sort((a, b) => projectDate(b).localeCompare(projectDate(a)));
const modal = document.querySelector('#project-modal');
const modalContent = document.querySelector('#modal-content');
const home = document.querySelector('.intro');
const about = document.querySelector('#about');
const videoPanel = document.querySelector('#video');
const archive = document.querySelector('#all-work');
const archiveContent = document.querySelector('#archive-content');
const archiveFilters = document.querySelector('#archive-filters');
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
let videoStreamController;
let videoObjectUrls = [];
const videoStreamCounts = {"10":6,"11":3,"01":5,"02":4,"03":4,"04":4,"05":3,"06":3,"07":5,"08":4,"09":9}; // Populated after the 4K streams are prepared.

function stopVideoStreams() {
  if (videoStreamController) videoStreamController.abort();
  videoStreamController = null;
  videoObjectUrls.forEach(url => URL.revokeObjectURL(url));
  videoObjectUrls = [];
}

function prepareHighQualityVideo(video, signal) {
  const source = video.querySelector('source')?.getAttribute('src') || video.getAttribute('src');
  const match = source && source.match(/video-web\/(\d{2})\.mp4$/);
  if (!match) return;
  const number = match[1];
  const badge = document.createElement('span');
  badge.className = 'video-quality';
  badge.setAttribute('aria-live', 'polite');
  badge.textContent = 'LOADING VIDEO';
  let waitingFor4K = false;
  video.insertAdjacentElement('afterend', badge);
  video.addEventListener('loadedmetadata', () => {
    if (!waitingFor4K) badge.textContent = video.videoHeight >= 2000 ? '4K' : video.videoHeight ? video.videoHeight + 'P' : 'VIDEO';
  });
  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const loadCompleteHighQuality = async () => {
    waitingFor4K = true;
    badge.textContent = 'LOADING 4K — PLEASE WAIT';
    const download = new AbortController();
    const cancelDownload = () => download.abort();
    signal.addEventListener('abort', cancelDownload, { once: true });
    const timeout = setTimeout(cancelDownload, 30000);
    try {
      const parts = [];
      for (let i = 0; i < videoStreamCounts[number]; i++) {
        const suffix = 'a' + String.fromCharCode(97 + i);
        const response = await fetch('./assets/video-stream-hq/' + number + '/part-' + suffix, { signal: download.signal });
        if (!response.ok) throw new Error('Video segment unavailable');
        parts.push(await response.arrayBuffer());
      }
      if (signal.aborted) return;
      const wasPlaying = !video.paused;
      const time = video.currentTime;
      const url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
      videoObjectUrls.push(url);
      video.addEventListener('error', () => { if (!signal.aborted && video.src === url) { badge.textContent = '720P — COMPATIBILITY'; video.src = source; } }, { once: true });
      video.addEventListener('loadedmetadata', () => { if (Number.isFinite(time)) video.currentTime = Math.min(time, video.duration || time); if (wasPlaying) video.play().catch(() => {}); }, { once: true });
      waitingFor4K = false;
      video.src = url;
    } catch (error) {
      if (!signal.aborted) { waitingFor4K = false; console.error('Unable to load 4K video:', error); badge.textContent = '720P — COMPATIBILITY'; }
    } finally {
      clearTimeout(timeout);
      signal.removeEventListener('abort', cancelDownload);
    }
  };
  const resumePlayback = !video.paused;
  if (resumePlayback) video.addEventListener('canplay', () => video.play().catch(() => {}), { once: true });
  if (location.protocol === 'file:') {
    video.src = './assets/video-enhanced/' + number + '.mp4';
    return;
  }
  const mime = 'video/mp4; codecs="avc1.640033, mp4a.40.2"';
  // iPhone Safari and iOS browsers may expose ManagedMediaSource instead of MediaSource.
  const Source = [window.MediaSource, window.ManagedMediaSource].find(candidate =>
    candidate && typeof candidate.isTypeSupported === 'function' && candidate.isTypeSupported(mime)
  );
  if (!Source || !videoStreamCounts[number]) {
    if (isAppleMobile && videoStreamCounts[number]) loadCompleteHighQuality();
    else badge.textContent = '720P — COMPATIBILITY';
    return;
  }
  badge.textContent = 'LOADING 4K';
  if (Source === window.ManagedMediaSource) {
    video.disableRemotePlayback = true;
    video.setAttribute('disableRemotePlayback', '');
  }
  const mediaSource = new Source();
  const objectUrl = URL.createObjectURL(mediaSource);
  videoObjectUrls.push(objectUrl);
  const streamDownload = new AbortController();
  signal.addEventListener('abort', () => streamDownload.abort(), { once: true });
  let switchedBack = false;
  const useCompatibleVideo = () => {
    if (signal.aborted || switchedBack) return;
    switchedBack = true;
    streamDownload.abort();
    clearTimeout(startupTimeout);
    video.src = source;
    badge.textContent = '720P — COMPATIBILITY';
    video.play().catch(() => {});
  };
  const startupTimeout = setTimeout(useCompatibleVideo, 18000);
  video.addEventListener('playing', () => clearTimeout(startupTimeout), { once: true });
  video.addEventListener('error', useCompatibleVideo, { once: true });
  video.src = objectUrl;
  mediaSource.addEventListener('sourceopen', async () => {
    try {
      if (signal.aborted || switchedBack) return;
      const buffer = mediaSource.addSourceBuffer(mime);
      for (let i = 0; i < videoStreamCounts[number]; i++) {
        if (signal.aborted) return;
        const suffix = 'a' + String.fromCharCode(97 + i);
        const response = await fetch('./assets/video-stream-hq/' + number + '/part-' + suffix, { signal: streamDownload.signal });
        if (!response.ok) throw new Error('Video segment unavailable');
        const bytes = await response.arrayBuffer();
        await new Promise((resolve, reject) => {
          buffer.addEventListener('updateend', resolve, { once: true });
          buffer.addEventListener('error', reject, { once: true });
          buffer.appendBuffer(bytes);
        });
      }
      if (!signal.aborted && mediaSource.readyState === 'open') mediaSource.endOfStream();
    } catch (error) {
      if (signal.aborted || switchedBack) return;
      console.error('Unable to load 4K video:', error);
      useCompatibleVideo();
    }
  }, { once: true });
}

let selectedCategory = 'all';
let archiveCategory = 'all';
let archiveMode = 'grid';
let archiveSort = 'year';
let archiveDirection = -1;
const mobileViewport = window.matchMedia('(max-width: 650px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#archive-year').textContent = new Date().getFullYear();

function selectProject(project, index) {
  activeProject = project;
  activeIndex = index;
  const img = document.createElement('img');
  img.src = project.cover;
  img.alt = project.alt;
  homeHeroMedia.classList.toggle('video-cover', project.mediaType === 'video');
  homeHeroMedia.style.setProperty('--hero-image', `url("${img.src.replaceAll('\"', '%22')}")`);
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

function vimeoFrame(id, title, autoplay) {
  return `<iframe class="vimeo-player" src="https://player.vimeo.com/video/${encodeURIComponent(id)}?playsinline=1${autoplay ? '&autoplay=1&muted=1' : ''}" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
}
function filmMarkup(film, title, autoplay, index) {
  const backup = film.backup || film.media || film.src;
  if (!film.vimeoId) return `<video controls playsinline ${autoplay ? 'autoplay muted' : ''} preload="metadata" poster="${film.cover || film.poster}"><source src="${backup}"></video>`;
  const switcher = backup ? `<div class="film-actions"><button type="button" data-backup="${index}">备用播放 / BACKUP ↗</button><p>Vimeo 无法播放时，可切换备用线路</p></div>` : '';
  return `<div class="film-player"><div class="film-frame">${vimeoFrame(film.vimeoId,title,autoplay)}</div>${switcher}</div>`;
}
function showProject(project, displayNumber = projects.indexOf(project) + 1) {
  const films = [project, ...(project.videos || [])];
  const asset = project.mediaType === 'video' ? filmMarkup(project,project.alt,true,0) : `<img src="${project.media || project.cover}" alt="${project.alt}">`;
  const gallery = project.gallery ? `<section class="gallery" aria-label="${project.title} image gallery">${project.gallery.map((image, i) => `<img src="${image}" loading="lazy" alt="${project.alt} — image ${i + 1}">`).join('')}</section>` : '';
  const moreVideos = project.videos ? `<section class="project-videos" aria-label="${project.title} films">${project.videos.map((video, index) => filmMarkup(video,`${project.alt} — film ${index + 2}`,false,index + 1)).join('')}</section>` : '';
  modalContent.innerHTML = `<div class="modal-media">${asset}</div><section class="modal-detail"><span>[ ${String(displayNumber).padStart(2, '0')} ]</span><div><h2>${project.title}</h2><p>${project.description}</p><div class="modal-meta"><span>CLIENT — ${project.client}</span><span>YEAR — ${project.year}</span><span>${project.material}</span></div></div></section>${gallery}${moreVideos}`;
  stopVideoStreams();
  videoStreamController = new AbortController();
  modalContent.querySelectorAll('[data-backup]').forEach(button => {
    const index = Number(button.dataset.backup), film = films[index], frame = button.closest('.film-player').querySelector('.film-frame');
    const message = button.nextElementSibling;
    let backupController = null;
    button.addEventListener('click', () => {
      if (button.dataset.mode === 'backup') {
        if (backupController) backupController.abort();
        button.parentElement.querySelector('.quality-button')?.remove();
        frame.innerHTML = vimeoFrame(film.vimeoId, index ? `${project.alt} — film ${index + 1}` : project.alt, true);
        button.dataset.mode = 'vimeo'; button.textContent = '备用播放 / BACKUP ↗'; message.textContent = 'Vimeo 无法播放时，可切换备用线路';
        return;
      }
      const player = document.createElement('video'); player.controls = true; player.playsInline = true; player.autoplay = true; player.muted = true; player.preload = 'metadata'; player.poster = film.cover || film.poster || '';
      const source = document.createElement('source'); source.src = film.backup || film.media || film.src; player.append(source); frame.replaceChildren(player);
      button.dataset.mode = 'backup'; button.textContent = '返回 VIMEO ↗'; message.textContent = '点击播放器打开声音';
      backupController = new AbortController();
      const currentBackupController = backupController;
      videoStreamController.signal.addEventListener('abort', () => currentBackupController.abort(), { once: true });
      player.addEventListener('error', () => { message.textContent = '备用视频暂时无法加载，请检查网络或重试'; });
      source.addEventListener('error', () => { message.textContent = '备用视频暂时无法加载，请检查网络或重试'; });
      if (/video-web\/\d{2}\.mp4$/.test(source.getAttribute('src'))) {
        const qualityButton = document.createElement('button');
        qualityButton.type = 'button'; qualityButton.className = 'quality-button'; qualityButton.textContent = '高清 4K';
        qualityButton.addEventListener('click', () => {
          qualityButton.disabled = true;
          message.textContent = '正在加载 4K；网络较慢时将返回流畅播放';
          prepareHighQualityVideo(player, currentBackupController.signal);
          const badge = frame.querySelector('.video-quality');
          if (badge) {
            const observer = new MutationObserver(() => {
              if (badge.textContent.includes('720P')) message.textContent = '高清暂时不可用，正在流畅播放';
              else if (badge.textContent === '4K') message.textContent = '正在播放 4K';
            });
            observer.observe(badge, { childList: true, characterData: true, subtree: true });
            currentBackupController.signal.addEventListener('abort', () => observer.disconnect(), { once: true });
          }
        }, { once: true });
        button.parentElement.insertBefore(qualityButton, message);
        message.textContent = '流畅播放；可切换高清 4K';
      }
      player.play().catch(() => { message.textContent = '请点击视频开始播放'; });
    });
  });
  modalContent.querySelectorAll('video').forEach((video, index) => {
    if (index === 0) prepareHighQualityVideo(video, videoStreamController.signal);
    else video.addEventListener('play', () => prepareHighQualityVideo(video, videoStreamController.signal), { once: true });
  });
  modal.showModal();
  restartCarousel();
}

function renderProjectList(items) {
items = items.slice(0, 5);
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
  button.addEventListener('click', () => { selectProject(project, index); showProject(project, index + 1); });
  projectList.appendChild(button);
});
if (items.length) selectProject(items[0], 0);
else { homeProject.textContent = ''; homeIndex.textContent = '00'; }
restartCarousel();
}
document.querySelector('#home-view').addEventListener('click', () => { if (activeProject) showProject(activeProject, activeIndex + 1); });

const videoList = document.querySelector('#video-list');
document.querySelector('#video-empty').hidden = videoProjects.length > 0;
videoProjects.forEach(project => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${project.id}  ${project.title} ↗`;
  button.addEventListener('click', () => showProject(project));
  videoList.appendChild(button);
});

function archiveItems(category) {
  if (category === 'video') return projects.filter(project => project.mediaType === 'video');
  if (category === 'photo') return projects.filter(project => project.mediaType !== 'video');
  return projects;
}

function renderArchive() {
  archiveFilters.replaceChildren();
  [['all', 'ALL'], ['photo', 'PHOTOGRAPHY'], ['video', 'VIDEO']].forEach(([category, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${label} [${String(archiveItems(category).length).padStart(2, '0')}]`;
    button.classList.toggle('active', category === archiveCategory);
    button.setAttribute('aria-pressed', String(category === archiveCategory));
    button.addEventListener('click', () => { archiveCategory = category; renderArchive(); });
    archiveFilters.appendChild(button);
  });
  const items = [...archiveItems(archiveCategory)];
  if (archiveMode === 'list') items.sort((a, b) => { if (archiveSort === 'year') { const ay = Number(a.year), by = Number(b.year); if (!ay || !by) return ay ? -1 : by ? 1 : 0; return (ay - by) * archiveDirection; } return String(a[archiveSort] || '').localeCompare(String(b[archiveSort] || '')) * archiveDirection; });
  archiveContent.className = archiveMode === 'grid' ? 'archive-grid' : 'archive-list';
  archiveContent.replaceChildren();
  document.querySelector('#archive-empty').hidden = items.length > 0;
  if (archiveMode === 'list' && items.length) {
    const heading = document.createElement('div'); heading.className = 'archive-list-head';
    [['title', 'TITLE'], ['client', 'CLIENT'], ['category', 'TYPE'], ['year', 'YEAR']].forEach(([field, label]) => {
      const button = document.createElement('button'); button.type = 'button';
      button.textContent = `${label} ${archiveSort === field ? (archiveDirection === 1 ? '↑' : '↓') : '↕'}`;
      button.addEventListener('click', () => { archiveDirection = archiveSort === field ? -archiveDirection : 1; archiveSort = field; renderArchive(); });
      heading.appendChild(button);
    });
    archiveContent.appendChild(heading);
  }
  items.forEach((project, index) => {
    const button = document.createElement('button'); button.type = 'button';
    button.className = archiveMode === 'grid' ? 'archive-card' : 'archive-row';
    if (project.mediaType === 'video') button.classList.add('video-card');
    button.setAttribute('aria-label', `View ${project.title}`);
    if (archiveMode === 'grid') {
      const image = document.createElement('img'); image.src = project.cover; image.alt = project.alt; image.loading = 'lazy';
      const number = document.createElement('span'); number.className = 'archive-number'; number.textContent = `[${String(index + 1).padStart(2, '0')}]`;
      const kind = document.createElement('span'); kind.className = 'archive-kind'; kind.textContent = project.mediaType === 'video' ? 'VIDEO' : 'PHOTOGRAPHY';
      const title = document.createElement('span'); title.className = 'archive-title'; title.textContent = project.title;
      button.append(image, number, kind, title);
    } else {
      const number = document.createElement('span'); number.className = 'archive-row-number'; number.textContent = `[${String(index + 1).padStart(2, '0')}]`;
      const title = document.createElement('strong'); title.textContent = project.title;
      const client = document.createElement('span'); client.textContent = project.client;
      const category = document.createElement('span'); category.textContent = project.category;
      const year = document.createElement('span'); year.textContent = project.year;
      button.append(number, title, client, category, year);
    }
    button.addEventListener('click', () => showProject(project, index + 1));
    archiveContent.appendChild(button);
  });
}

document.querySelectorAll('.archive-modes button').forEach(button => button.addEventListener('click', () => {
  archiveMode = button.dataset.mode;
  document.querySelectorAll('.archive-modes button').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  renderArchive();
}));

function navigate() {
  const route = location.hash === '#video' ? 'video' : location.hash === '#all-work' ? 'archive' : 'work';
  document.body.classList.toggle('archive-open', route === 'archive');
  home.hidden = route === 'about' || route === 'archive';
  videoPanel.hidden = true;
  about.hidden = route !== 'about';
  archive.hidden = route !== 'archive';
  if (route === 'archive') { renderArchive(); restartCarousel(); }
  else if (route !== 'about') {
    const filtered = archiveItems(selectedCategory);
    document.querySelector('#home-empty').textContent = route === 'video' && !videoProjects.length ? 'VIDEO WORK COMING SOON' : 'NO PROJECTS IN THIS CATEGORY YET';
    renderProjectList(filtered);
  }
  else restartCarousel();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => {
  if (location.hash === '#video') selectedCategory = 'video';
  else if (location.hash === '#top' || !location.hash) selectedCategory = 'all';
  document.querySelectorAll('#project-filters button').forEach(button => { const active = button.dataset.category === selectedCategory; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  navigate();
});
document.querySelectorAll('#project-filters button').forEach(button => button.addEventListener('click', () => {
  selectedCategory = button.dataset.category;
  document.querySelectorAll('#project-filters button').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  navigate();
}));
if (location.hash === '#video') { selectedCategory = 'video'; document.querySelectorAll('#project-filters button').forEach(button => { const active = button.dataset.category === selectedCategory; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); }); }
navigate();
document.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('close', () => { stopVideoStreams(); modalContent.innerHTML = ''; restartCarousel(); });
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
mobileViewport.addEventListener('change', restartCarousel);
reducedMotion.addEventListener('change', restartCarousel);
document.addEventListener('visibilitychange', restartCarousel);
