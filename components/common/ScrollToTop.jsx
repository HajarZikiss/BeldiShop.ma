
import { useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const { useLocation } = ReactRouterDOM;

export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};
