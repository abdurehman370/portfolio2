import { useEffect } from 'react';
import AOS from 'aos';

const LazySection = ({ children }) => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return children;
};

export default LazySection;
