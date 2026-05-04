import React, { useEffect, useRef } from 'react';

const ScrollReveal = ({ children, className = '', stagger = false }) => {
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // For staggered children
          if (stagger) {
            const children = entry.target.querySelectorAll('.reveal-item');
            children.forEach((child, index) => {
              child.style.transitionDelay = `${index * 0.1}s`;
              child.classList.add('visible');
            });
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const current = domRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [stagger]);

  return (
    <div ref={domRef} className={`${className} scroll-reveal`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
