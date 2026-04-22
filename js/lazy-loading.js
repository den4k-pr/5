
document.addEventListener('DOMContentLoaded', () => {
  const components = Array.from(document.querySelectorAll('[data-component]'));
  revealSequentially(components);
});

async function revealSequentially(components) {
  for (const component of components) {
    await waitUntilReady(component);
    component.classList.add('is-ready');
  }
}

function waitUntilReady(component) {
  return new Promise(resolve => {
    const images = component.querySelectorAll('img');
    const videos = component.querySelectorAll('video');
    const total = images.length + videos.length;

    if (total === 0) {
      waitForFonts().then(resolve);
      return;
    }

    let loaded = 0;
    const check = () => {
      loaded++;
      if (loaded >= total) {
        waitForFonts().then(resolve);
      }
    };

    images.forEach(img => {
      if (img.complete) check();
      else {
        img.addEventListener('load', check);
        img.addEventListener('error', check);
      }
    });

    videos.forEach(video => {
      if (video.readyState >= 3) check();
      else {
        video.addEventListener('loadeddata', check);
        video.addEventListener('error', check);
      }
    });
  });
}

function waitForFonts() {
  if (document.fonts) return document.fonts.ready;
  return Promise.resolve();
}

/* --- Стиль для плавної появи --- */
const style = document.createElement('style');
style.textContent = `
  [data-component] { opacity: 0; transform: translateY(20px); transition: all 0.4s ease; }
  [data-component].is-ready { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
