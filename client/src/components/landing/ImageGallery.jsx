import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ImageGallery = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section className="py-16 bg-white relative overflow-hidden" ref={ref}>
      {/* Floating Decorative shapes */}
      <motion.img 
        src="/(shapes)/Ellipse 19.svg" 
        alt="" 
        className="absolute left-10 top-10 w-5 opacity-40 pointer-events-none"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 20.svg" 
        alt="" 
        className="absolute right-10 bottom-10 w-6 opacity-30 pointer-events-none"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center items-end gap-4 md:gap-6"
        >
          {/* First Image - with blue corner accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Blue corner accent - top left */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-4 border-l-4 border-blue-500 z-10" />
            <div className="w-40 h-48 md:w-48 md:h-56 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="/(Images)/pexels-brett-sayles-2881232.svg" 
                alt="Real estate agent"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Second Image - Center, larger with blue top accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative -mb-8"
          >
            {/* Blue square accent - top */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-500 z-10" />
            <div className="w-48 h-56 md:w-56 md:h-64 rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/(Images)/pexels-brett-sayles-2881232-1.svg" 
                alt="Client meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Third Image - with orange corner accents */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative"
          >
            {/* Orange corner accent - top right */}
            <div className="absolute -top-3 -right-3 w-6 h-12 border-t-4 border-r-4 border-orange-500 z-10" />
            {/* Orange corner accent - bottom left */}
            <div className="absolute -bottom-3 -left-3 w-12 h-6 border-b-4 border-l-4 border-orange-500 z-10" />
            <div className="w-40 h-48 md:w-48 md:h-56 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="/(Images)/pexels-brett-sayles-2881232-2.svg" 
                alt="Happy clients"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageGallery;
