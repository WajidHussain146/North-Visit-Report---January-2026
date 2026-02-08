// ---------- Smooth Scroll for Navbar Buttons ----------
document.querySelectorAll('.brand-links button').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.textContent.trim().toLowerCase();
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---------- Scroll Animation for Text ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

// Apply animation to competitor analysis + summary sections
document.querySelectorAll('.analysis-text ul li, .summary-section ul li').forEach(item => {
  observer.observe(item);
});

// ---------- Lightbox for Images & Videos ----------
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = lightbox.querySelector('.close');

  // Create one reusable video element
  const lightboxVideo = document.createElement('video');
  lightboxVideo.controls = true;
  lightboxVideo.className = 'lightbox-content';
  lightboxVideo.style.display = 'none';
  lightbox.appendChild(lightboxVideo);

  // Create left/right navigation arrows
  const leftArrow = document.createElement('span');
  const rightArrow = document.createElement('span');
  leftArrow.textContent = '❮';
  rightArrow.textContent = '❯';
  leftArrow.className = 'nav-arrow left-arrow';
  rightArrow.className = 'nav-arrow right-arrow';
  lightbox.appendChild(leftArrow);
  lightbox.appendChild(rightArrow);

  let currentIndex = -1;
  let currentGroup = [];

  // Function to open image/video
  function openMedia(index, group) {
    if (!group || index < 0 || index >= group.length) return;
    const media = group[index];
    lightbox.style.display = 'flex';

    if (media.tagName === 'IMG') {
      lightboxVideo.pause();
      lightboxVideo.src = '';
      lightboxVideo.style.display = 'none';
      lightboxImg.src = media.src;
      lightboxImg.style.display = 'block';
    } else if (media.tagName === 'VIDEO') {
      const source = media.querySelector('source');
      const src = source ? source.src : media.currentSrc || media.src;
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = src;
      lightboxVideo.play().catch(() => {});
    }

    currentIndex = index;
    currentGroup = group;
    leftArrow.style.display = (index > 0) ? 'block' : 'none';
    rightArrow.style.display = (index < group.length - 1) ? 'block' : 'none';
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
    lightboxVideo.pause();
    lightboxVideo.src = '';
  }

  // Attach click listeners per .analysis-images container
  document.querySelectorAll('.analysis-images').forEach(container => {
    container.addEventListener('click', e => {
      const target = e.target;
      if (target.classList.contains('thumbnail')) {
        const group = Array.from(container.querySelectorAll('.thumbnail'));
        const index = group.indexOf(target);
        openMedia(index, group);
      }
    });
  });

  // Navigation
  leftArrow.addEventListener('click', e => {
    e.stopPropagation();
    if (currentIndex > 0) openMedia(currentIndex - 1, currentGroup);
  });

  rightArrow.addEventListener('click', e => {
    e.stopPropagation();
    if (currentIndex < currentGroup.length - 1) openMedia(currentIndex + 1, currentGroup);
  });

  // Close handlers
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard controls
  document.addEventListener('keydown', e => {
    if (lightbox.style.display !== 'flex') return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && currentIndex > 0) openMedia(currentIndex - 1, currentGroup);
    if (e.key === 'ArrowRight' && currentIndex < currentGroup.length - 1) openMedia(currentIndex + 1, currentGroup);
  });
});

// ---------- Smooth Scroll for "North Visit Report" Title ----------
document.getElementById('nav-summary').addEventListener('click', () => {
  const summarySection = document.getElementById('summary');
  if (summarySection) {
    summarySection.scrollIntoView({ behavior: 'smooth' });
  }
});