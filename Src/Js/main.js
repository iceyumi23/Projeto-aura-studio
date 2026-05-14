const slider = document.querySelector('[data-slider]');
const testimonials = slider ? Array.from(slider.querySelectorAll('.testimonial-card')) : [];
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

document.querySelectorAll('[data-prev], [data-next]').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.hasAttribute('data-next') ? 1 : -1;
    changeTestimonial(currentIndex + direction);
  });
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    changeTestimonial(Number(dot.dataset.dot));
  });
});

function changeTestimonial(index) {
  const nextIndex = (index + testimonials.length) % testimonials.length;
  testimonials[currentIndex]?.classList.remove('active');
  dots[currentIndex]?.classList.remove('active');
  testimonials[nextIndex]?.classList.add('active');
  dots[nextIndex]?.classList.add('active');
  currentIndex = nextIndex;
}

/* Build Sequence Setup */
function setupBuildSequence() {
  const section = document.querySelector('.build-sequence');
  const video = section?.querySelector('.build-sequence-video');
  const blocks = section ? section.querySelectorAll('.build-block') : [];

  if (!section || !video || !blocks.length) {
    console.warn('[Build Sequence] Missing elements - setup skipped');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const setVideoFrame = (progress, duration) => {
    video.currentTime = Math.max(0, Math.min(duration, duration - duration * progress));
  };

  const initSequence = () => {
    const videoDuration = video.duration;

    if (!videoDuration || videoDuration === Infinity) {
      requestAnimationFrame(initSequence);
      return;
    }

    gsap.set(video, { currentTime: videoDuration });

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'center center',
        end: 'bottom center',
        pin: section,
        scrub: 1,
        anticipatePin: 1,
        markers: false,
        onRefresh: (self) => {
          setVideoFrame(self.progress, videoDuration);
        },
        onLeave: () => {
          setVideoFrame(1, videoDuration);
          timeline.progress(1);
        },
        onLeaveBack: () => {
          setVideoFrame(0, videoDuration);
          timeline.progress(0);
        },
      },
    });

    timeline.to(video, { currentTime: 0, duration: 1 }, 0);

    blocks.forEach((block, index) => {
      const position = parseFloat(block.dataset.position) || (index + 1) / (blocks.length + 1);
      const fadeInStart = Math.max(0, position - 0.12);
      const fadeOutStart = Math.min(1, position + 0.08);

      timeline.fromTo(
        block,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' },
        fadeInStart
      );
      timeline.to(
        block,
        { autoAlpha: 0, y: -30, duration: 0.35, ease: 'power3.in' },
        fadeOutStart
      );
    });

    const syncState = () => {
      ScrollTrigger.refresh();
      const st = timeline.scrollTrigger;
      if (st && st.progress !== undefined) {
        timeline.progress(st.progress);
      }
    };

    window.addEventListener('pageshow', syncState);
    window.addEventListener('load', syncState);
  };

  if (video.readyState >= 1) {
    initSequence();
  } else {
    video.addEventListener('loadedmetadata', initSequence, { once: true });
  }
}

window.addEventListener('load', () => {
  if (!testimonials.length) return;
  testimonials[0].classList.add('active');
  
  // Setup Build Sequence after page load
  setupBuildSequence();
});

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelectorAll('input, textarea, select').forEach((field) => {
      field.value = '';
    });
    alert('Mensagem enviada! Entraremos em contato em breve.');
  });
}

// Refresh ScrollTrigger on resize (for responsiveness)
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});
