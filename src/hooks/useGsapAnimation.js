import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useEffect, useState } from 'react';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const useGsapAnimation = ({
  direction = 'bottom',
  delay = 0,
  duration = 1,
  once = true,
  stagger = 0,
}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const element = elementRef.current;

      if (!element) return;
  
      let fromProps = {};
  
      switch (direction) {
      case 'bottom':
        fromProps = { y: 100, opacity: 0 };
        break;
      case 'right':
        fromProps = { x: 100, opacity: 0 };
        break;
      case 'left':
        fromProps = { x: -100, opacity: 0 };
        break;
      case 'fade':
        fromProps = { opacity: 0 };
        break;
      default:
        fromProps = { y: 100, opacity: 0 };
      }
  
      gsap.from(element.children, {
        ...fromProps,
        delay,
        duration,
        stagger,
        scrollTrigger: {
          trigger: element,
          start: 'top 70%',
          end: 'bottom 20%',
          toggleActions: 'play none none none',
          once,
        },
      });
  
      ScrollTrigger.refresh(); 
    }, 100); 
  
    return () => clearTimeout(timeout);
  }, [direction, delay, duration, once, stagger]);

  return elementRef;
};

export default useGsapAnimation;
