import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for handling scroll position and direction
 */
export const useScroll = (threshold = 100) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    // Check if scrolled past threshold
    setScrolled(currentScrollY > threshold);

    // Determine scroll direction
    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      setScrollDirection('down');
    } else if (currentScrollY < lastScrollY) {
      setScrollDirection('up');
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY, threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { scrolled, scrollDirection, scrollY: lastScrollY };
};

export default useScroll;
