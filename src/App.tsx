import React, { useState } from 'react';
import Router from './components/Router';
import type { RouterChildProps } from './components/Router';
import Header from './components/Header';
import HomePage from './components/HomePage';
import AboutUsPage from './components/AboutUsPage';

interface AppContentProps extends RouterChildProps {}

const AppContent: React.FC<AppContentProps> = ({ currentPath, navigate }) => {
  const [currentProject, setCurrentProject] = useState<number>(0);

  console.log('Current path:', currentPath);

  const handleProjectChange = (projectIndex: number): void => {
    setCurrentProject(projectIndex);
  };

  return (
    <div className="min-h-screen">
      <Header 
        currentPath={currentPath} 
        navigate={navigate} 
        currentProject={currentProject}
      />
      
      <main>
        {currentPath === '/about-us' ? (
          <AboutUsPage navigate={navigate} />
        ) : (
          <HomePage 
            onProjectChange={handleProjectChange} 
            navigate={navigate} 
          />
        )}
      </main>

      {/* Performance Optimization: Preload gradients */}
      <div className="hidden">
        <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-50" />
        <div className="bg-gradient-to-br from-stone-100 via-neutral-50 to-amber-50" />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent currentPath="" navigate={() => {}} />
    </Router>
  );
};

export default App;