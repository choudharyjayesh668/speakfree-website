import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AppLogos } from './components/AppLogos';
import { WorkflowSection } from './components/WorkflowSection';
import { FeaturesSection } from './components/FeaturesSection';
import { StatementSection } from './components/StatementSection';
import { UnderTheHoodSection } from './components/UnderTheHoodSection';
import { InstallSection } from './components/InstallSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    // Both modules initialize once on import, after the portal has mounted.
    for (const path of ['/assets/system.js', '/assets/motion/motion.js']) {
      const url = new URL(path, window.location.origin).href;
      import(/* @vite-ignore */ url);
    }

    const features = document.getElementById('features');
    const link = document.querySelector('.nav__link[href="#features"]');
    const onScroll = () => {
      const { top, bottom } = features.getBoundingClientRect();
      if (top <= 140 && bottom > 140) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // The workflow's thin rule advances with native page scroll. Keep the
    // content fully visible; this is a quiet progress cue, not a reveal.
    const workflow = document.getElementById('workflow');
    const underhoodSection = document.querySelector('[data-circle-reveal]');
    const underhoodContent = underhoodSection?.querySelector('.sf-underhood');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const updateWorkflowProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (motionPreference.matches) return;
        if (workflow) {
          const rect = workflow.getBoundingClientRect();
          const start = window.innerHeight * 0.82;
          const end = window.innerHeight * 0.28;
          const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + start - end)));
          workflow.style.setProperty('--workflow-progress', String(progress));
        }
        if (underhoodSection && underhoodContent) {
          const rect = underhoodContent.getBoundingClientRect();
          const isInView = rect.top < window.innerHeight && rect.bottom > 0;
          underhoodSection.classList.toggle('is-scroll-ready', isInView);
          if (isInView) {
            const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
            const maxRadius = Math.hypot(rect.width, rect.height) / Math.SQRT2;
            const revealProgress = Math.min(1, progress * 1.15);
            const radius = maxRadius * (0.35 + revealProgress * 0.65);
            underhoodSection.style.setProperty('--section-reveal-radius', `${radius}px`);
            underhoodSection.style.setProperty('--section-reveal-diameter', `${radius * 2}px`);
          } else {
            underhoodSection.style.removeProperty('--section-reveal-radius');
            underhoodSection.style.removeProperty('--section-reveal-diameter');
          }
        }
      });
    };
    const onMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        underhoodSection?.classList.remove('is-scroll-ready');
        underhoodSection?.style.removeProperty('--section-reveal-radius');
        underhoodSection?.style.removeProperty('--section-reveal-diameter');
      } else {
        updateWorkflowProgress();
      }
    };
    motionPreference.addEventListener('change', onMotionPreferenceChange);
    window.addEventListener('scroll', updateWorkflowProgress, { passive: true });
    window.addEventListener('resize', updateWorkflowProgress, { passive: true });
    updateWorkflowProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', updateWorkflowProgress);
      window.removeEventListener('resize', updateWorkflowProgress);
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  return createPortal(
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <AppLogos />
        <WorkflowSection />
        <FeaturesSection />
        <StatementSection />
        <UnderTheHoodSection />
        <InstallSection />
        <OpenSourceSection />
        <FaqSection />
      </main>
      <Footer />
    </>,
    document.body
  );
}
