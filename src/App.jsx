import { useState } from 'react';
import Preloader from './components/Preloader';
import Navigation from './components/Navigation';
import Hero from './components/Hero';

import TheSolution from './components/TheSolution';

function App() {
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setPreloaderComplete(true)} />
      {preloaderComplete && (
        <main>
          <Navigation />
          <Hero />
          <TheSolution />
          {/* We will add The Brief, How It Works, Craft, Tech, and Footer here */}
        </main>
      )}
    </>
  );
}

export default App;
