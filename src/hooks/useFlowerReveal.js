import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useFlowerReveal() {
  const location = useLocation();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const observeElements = () => {
      const els = document.querySelectorAll('.about-flowers');
      els.forEach((el) => io.observe(el));
    };

    observeElements();
    const timer = setTimeout(observeElements, 250);

    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [location.pathname]);
}
