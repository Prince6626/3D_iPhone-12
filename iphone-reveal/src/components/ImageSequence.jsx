import React, { useRef, useEffect, useState } from 'react';
import { useScroll,useTransform, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 240;

export default function ImageSequence() {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const { scrollYProgress } = useScroll();

  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages = [];
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        // Format: ezgif-frame-001.jpg, ezgif-frame-010.jpg, ezgif-frame-100.jpg
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${paddedIndex}.jpg`;
        await new Promise((resolve) => {
           img.onload = resolve;
           // If error, resolving anyway to avoid blocking, but logging
           img.onerror = () => {
               console.error(`Failed to load frame ${i}`);
               resolve();
           }
        });
        loadedImages.push(img);
        setLoadedCount(prev => prev + 1);
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

  const drawImage = (index) => {
    const canvas = canvasRef.current;
    if (!canvas || !images[index]) return;

    const ctx = canvas.getContext('2d');
    const img = images[index];

    // Maintain aspect ratio cover
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = drawWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawHeight = canvas.height;
      drawWidth = drawHeight * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };
  
  // Resize handler
  useEffect(() => {
    const handleResize = () => {
        if (canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
            // Redraw current frame after resize
            // We need the current index, but it's derived from scroll.
            // Simplified: just let the next scroll event handle it, or force update.
        }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial size
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sync with scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    
    // Map 0-1 to 0-(FRAME_COUNT-1)
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );
    
    console.log(`Scroll: ${(latest * 100).toFixed(1)}% | Frame: ${frameIndex + 1}/${FRAME_COUNT}`);
    requestAnimationFrame(() => drawImage(frameIndex));
  });

  // Draw initial frame when images are loaded
  useEffect(() => {
    if (images.length === FRAME_COUNT && canvasRef.current) {
      console.log('All frames loaded, drawing initial frame');
      drawImage(0);
    }
  }, [images]);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-apple-dark">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* Loading Indicator */}
      {loadedCount < FRAME_COUNT && (
        <div className="absolute inset-0 flex items-center justify-center bg-apple-dark z-50">
           <div className="text-white font-mono text-sm">
             Loading Sequence... {Math.round((loadedCount / FRAME_COUNT) * 100)}%
           </div>
        </div>
      )}
    </div>
  );
}
