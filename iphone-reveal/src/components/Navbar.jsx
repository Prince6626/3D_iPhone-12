import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  // Fade in navbar after scrolling down a bit (100px)
  useEffect(() => {
    return scrollY.onChange((latest) => {
      setVisible(latest > 100);
    });
  }, [scrollY]);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 border-b border-white/5 backdrop-blur-md bg-apple-dark/80`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ 
        opacity: visible ? 1 : 0,
        y: visible ? 0 : -20
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Product Name */}
        <div className="text-white text-xl font-semibold tracking-tight">
          iPhone 12
        </div>
{/* 
        Links */}
        {/* <div className="hidden md:flex space-x-8 text-sm text-white/70 font-medium">
          {['Display', 'Chip', 'Camera', '5G', 'Specs'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="hover:text-apple-blue transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div> */}

        {/* CTA */}
        <div className="flex items-center space-x-3">
          <button className="border border-apple-blue text-apple-blue hover:bg-apple-blue/10 text-sm px-6 py-2 rounded-full transition-all">
            Learn more
          </button>
          <button className="bg-apple-blue hover:bg-apple-blue/90 text-white text-sm px-6 py-2 rounded-full transition-all shadow-[0_0_20px_rgba(0,122,255,0.4)] hover:scale-105">
            Buy iPhone 12
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
