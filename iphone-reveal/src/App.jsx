import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import ImageSequence from './components/ImageSequence';
import TextOverlay from './components/TextOverlay';
import ProductInfo from './components/ProductInfo';

function App() {
  return (
    <div className="bg-apple-dark min-h-screen font-sans text-white selection:bg-apple-blue selection:text-white">
      {/* <Navbar /> */}
      
      {/* 
        Scroll Container 
        Height should be substantial to allow for smooth 240-frame playback.
        700vh gives us plenty of room.
      */}
      <main className="relative h-screen-700">
        
        {/* Sticky Container for pinned content (Canvas + Intro) */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-0">
          <ImageSequence />
          <TextOverlay />
        </div>

      </main>

      {/* Product Information Section - Positioned below scrollytelling */}
      <div className="relative z-10 bg-apple-dark">
        <ProductInfo />
      </div>
    </div>
  );
}

export default App;
