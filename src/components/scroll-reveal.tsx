'use client';

import { useEffect } from 'react';

const revealInset = 56;

export function ScrollReveal() {
  useEffect(() => {
    const main = document.getElementById('main');
    if (!main || !('IntersectionObserver' in window)) return;

    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const item = target as HTMLElement;
        if (item.dataset.scrollReveal === 'pending') item.dataset.scrollReveal = 'revealed';
        stopObserving(item);
      }
    }, { rootMargin: `0px 0px -${revealInset}px 0px` });

    function stopObserving(item: HTMLElement) {
      pending.delete(item);
      observer.unobserve(item);
    }

    const observeContent = () => {
      pending.forEach((item) => {
        if (main.contains(item)) return;
        item.dataset.scrollReveal = '';
        stopObserving(item);
      });

      main.querySelectorAll<HTMLElement>('[data-scroll-reveal=""]').forEach((item) => {
        if (item.getBoundingClientRect().top < window.innerHeight - revealInset) {
          item.dataset.scrollReveal = 'shown';
          return;
        }
        item.dataset.scrollReveal = 'pending';
        pending.add(item);
        observer.observe(item);
      });
    };

    function showFocusedContent(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const item = event.target.closest<HTMLElement>('[data-scroll-reveal]');
      if (item && item.dataset.scrollReveal !== 'shown') {
        item.dataset.scrollReveal = 'shown';
        stopObserving(item);
      }
    }

    observeContent();
    const changes = new MutationObserver(observeContent);
    changes.observe(main, { childList: true, subtree: true });
    main.addEventListener('focusin', showFocusedContent);

    return () => {
      changes.disconnect();
      observer.disconnect();
      main.removeEventListener('focusin', showFocusedContent);
      main.querySelectorAll<HTMLElement>('[data-scroll-reveal]').forEach((item) => {
        item.dataset.scrollReveal = '';
      });
    };
  }, []);

  return null;
}
