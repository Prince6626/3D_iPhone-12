import React from 'react';
import { motion } from 'framer-motion';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.8 }
  }
};

export default function ProductInfo() {
  return (
    <section className="bg-apple-dark text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Features Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-16 mb-32"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          
          {/* Feature 1: Display */}
          <motion.div className="space-y-4" variants={fadeInUp}>
            <h3 className="text-4xl font-semibold">Super Retina XDR display</h3>
            <p className="text-xl text-white/70">
              6.1-inch (diagonal) all-screen OLED display with 2532-by-1170-pixel resolution at 460 ppi.
            </p>
            <ul className="space-y-2 text-white/60">
              <li>• HDR display</li>
              <li>• True Tone</li>
              <li>• Wide color (P3)</li>
              <li>• Haptic Touch</li>
              <li>• 2,000,000:1 contrast ratio</li>
              <li>• 800 nits max brightness (typical)</li>
              <li>• 1200 nits max brightness (HDR)</li>
            </ul>
          </motion.div>

          {/* Feature 2: Chip */}
          <motion.div className="space-y-4" variants={fadeInUp}>
            <h3 className="text-4xl font-semibold">A14 Bionic chip</h3>
            <p className="text-xl text-white/70">
              The fastest chip in a smartphone. Period.
            </p>
            <ul className="space-y-2 text-white/60">
              <li>• Next-generation Neural Engine</li>
              <li>• 6-core CPU with 2 performance and 4 efficiency cores</li>
              <li>• 4-core GPU</li>
              <li>• 16-core Neural Engine</li>
            </ul>
          </motion.div>

          {/* Feature 3: Camera */}
          <motion.div className="space-y-4" variants={fadeInUp}>
            <h3 className="text-4xl font-semibold">Dual-camera system</h3>
            <p className="text-xl text-white/70">
              12MP Ultra Wide and Wide cameras with Night mode, Deep Fusion, and Smart HDR 3.
            </p>
            <ul className="space-y-2 text-white/60">
              <li>• Ultra Wide: ƒ/2.4 aperture and 120° field of view</li>
              <li>• Wide: ƒ/1.6 aperture</li>
              <li>• 2x optical zoom out</li>
              <li>• Digital zoom up to 5x</li>
              <li>• Night mode portraits</li>
              <li>• Dolby Vision HDR recording</li>
            </ul>
          </motion.div>

          {/* Feature 4: 5G */}
          <motion.div className="space-y-4" variants={fadeInUp}>
            <h3 className="text-4xl font-semibold">5G speed</h3>
            <p className="text-xl text-white/70">
              Superfast downloads. High-quality streaming. Responsive gaming.
            </p>
            <ul className="space-y-2 text-white/60">
              <li>• 5G (sub-6 GHz and mmWave)</li>
              <li>• Gigabit LTE</li>
              <li>• Wi-Fi 6 (802.11ax)</li>
              <li>• Bluetooth 5.0</li>
            </ul>
          </motion.div>

        </motion.div>

        {/* Specs Table */}
        <motion.div 
          className="border-t border-white/10 pt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <motion.h2 
            className="text-5xl font-bold mb-12"
            variants={fadeInUp}
          >
            Technical Specifications
          </motion.h2>
          
          <motion.div 
            className="space-y-8"
            variants={staggerContainer}
          >
            
            {/* Spec Row */}
            <motion.div 
              className="grid md:grid-cols-3 gap-4 pb-8 border-b border-white/10"
              variants={fadeInUp}
            >
              <div className="text-white/50 font-medium">Finish</div>
              <div className="md:col-span-2 text-white/90">
                Black, White, (PRODUCT)RED, Green, Blue
              </div>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-4 pb-8 border-b border-white/10"
              variants={fadeInUp}
            >
              <div className="text-white/50 font-medium">Capacity</div>
              <div className="md:col-span-2 text-white/90">
                64GB, 128GB, 256GB
              </div>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-4 pb-8 border-b border-white/10"
              variants={fadeInUp}
            >
              <div className="text-white/50 font-medium">Size and Weight</div>
              <div className="md:col-span-2 text-white/90">
                <div>Height: 5.78 inches (146.7 mm)</div>
                <div>Width: 2.82 inches (71.5 mm)</div>
                <div>Depth: 0.29 inch (7.4 mm)</div>
                <div>Weight: 5.78 ounces (164 grams)</div>
              </div>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-4 pb-8 border-b border-white/10"
              variants={fadeInUp}
            >
              <div className="text-white/50 font-medium">Water Resistance</div>
              <div className="md:col-span-2 text-white/90">
                Rated IP68 (maximum depth of 6 meters up to 30 minutes)
              </div>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-4 pb-8 border-b border-white/10"
              variants={fadeInUp}
            >
              <div className="text-white/50 font-medium">Battery</div>
              <div className="md:col-span-2 text-white/90">
                <div>Video playback: Up to 17 hours</div>
                <div>Video playback (streamed): Up to 11 hours</div>
                <div>Audio playback: Up to 65 hours</div>
                <div>Fast-charge capable: Up to 50% charge in 30 minutes with 20W adapter</div>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-20 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="text-5xl font-bold mb-6">Ready to upgrade?</h2>
          <p className="text-xl text-white/70 mb-8">
            Experience the power of iPhone 12 today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              className="bg-apple-blue hover:bg-apple-blue/90 text-white text-lg px-8 py-4 rounded-full transition-all shadow-[0_0_20px_rgba(0,122,255,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Buy iPhone 12
            </motion.button>
            <motion.button 
              className="border border-apple-blue text-apple-blue hover:bg-apple-blue/10 text-lg px-8 py-4 rounded-full transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn more
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

