const gallery = document.querySelector('.projects');

if (gallery) {
  const viewButtons = document.querySelectorAll('[data-view]');

  function setView(mode) {
    gallery.classList.toggle('is-index', mode === 'index');
    for (const button of viewButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.view === mode));
    }
  }

  // The archive also works when the browser blocks session storage.
  let mode = 'gallery';
  try {
    mode = sessionStorage.getItem('fieldwork-view') || mode;
  } catch {}
  setView(mode);

  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      setView(button.dataset.view);
      try {
        sessionStorage.setItem('fieldwork-view', button.dataset.view);
      } catch {}
    });
  }
}

const filters = Array.from(document.querySelectorAll('[data-filter]'));

if (filters.length) {
  const assetGroups = document.querySelectorAll('[data-group]');

  function filterAssets() {
    const project = location.hash.slice(1);
    const match = filters.find(button => button.dataset.filter === project);
    const active = match ? project : 'all';

    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === active));
    }
    for (const group of assetGroups) {
      group.hidden = active !== 'all' && group.dataset.group !== active;
    }
  }

  filterAssets();
  window.addEventListener('hashchange', filterAssets);
  for (const button of filters) {
    button.addEventListener('click', () => {
      location.hash = button.dataset.filter;
      filterAssets();
    });
  }
}

const viewer = document.querySelector('#asset-viewer');

if (viewer) {
  const image = viewer.querySelector('.dialog-image');
  const title = viewer.querySelector('h2');
  const downloads = viewer.querySelector('.asset-links');

  for (const button of document.querySelectorAll('.asset-preview')) {
    button.addEventListener('click', () => {
      const card = button.closest('.asset-card');
      const thumbnail = button.querySelector('img');
      const links = card.querySelectorAll('.asset-links a');

      image.src = thumbnail.dataset.full || thumbnail.src;
      image.alt = thumbnail.alt;
      image.style.background = button.classList.contains('dark') ? '#44382e' : '';
      title.textContent = card.querySelector('h3').textContent;
      downloads.replaceChildren(...Array.from(links, link => link.cloneNode(true)));
      viewer.showModal();
    });
  }

  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    const outsideX = event.clientX < bounds.left || event.clientX > bounds.right;
    const outsideY = event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outsideX || outsideY) viewer.close();
  });
}

for (const selector of document.querySelectorAll('.art-selector')) {
  const buttons = selector.querySelectorAll('[data-choice]');
  const panels = selector.querySelectorAll('[data-panel]');

  function showPanel(choice) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.panel !== choice;
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => showPanel(button.dataset.choice));
  }
  showPanel('0');
}
