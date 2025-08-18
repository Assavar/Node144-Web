import React, { useState, useEffect } from 'react';
import type { ReactElement } from 'react';

export interface RouterChildProps {
  currentPath: string;
  navigate: (path: string) => void;
}

interface RouterProps {
  children: ReactElement<RouterChildProps>;
}

const Router: React.FC<RouterProps> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  useEffect(() => {
    const handlePopState = (): void => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string): void => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  // Usar React.cloneElement con tipado correcto
  return React.cloneElement(children, {
    currentPath,
    navigate
  });
};

export default Router;