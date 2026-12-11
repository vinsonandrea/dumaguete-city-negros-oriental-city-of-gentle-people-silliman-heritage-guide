import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
  const isHome = window.location.pathname === '/';

  if (isHome) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-eyebrow', { y: 24, opacity: 0, duration: 0.7 })
      .from('.hero-title', { y: 42, opacity: 0, duration: 1 }, '-=0.35')
      .from('.hero-copy', { y: 24, opacity: 0, duration: 0.7 }, '-=0.55')
      .from('.hero-actions', { y: 20, opacity: 0, duration: 0.65 }, '-=0.45');
  } else {
    gsap.from('.page-header-content', {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }

  gsap.utils.toArray('.reveal').forEach((element) => {
    gsap.from(element, {
      y: 32,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 88%',
        once: true,
      },
    });
  });

  gsap.to('.scroll-progress', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
    },
  });
}
