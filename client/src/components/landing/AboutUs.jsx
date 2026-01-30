import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section className="py-20 bg-white relative overflow-hidden" ref={ref}>
      {/* Floating Decorative Shapes */}
      <motion.img 
        src="/(shapes)/Ellipse 21.svg" 
        alt="" 
        className="absolute -left-6 top-1/3 w-16 opacity-25 pointer-events-none"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 22.svg" 
        alt="" 
        className="absolute right-10 top-10 w-5 opacity-40 pointer-events-none"
        animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 23.svg" 
        alt="" 
        className="absolute left-1/4 bottom-10 w-4 opacity-35 pointer-events-none"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.img 
        src="/(shapes)/Rectangle 57.svg" 
        alt="" 
        className="absolute -right-4 bottom-1/3 w-12 opacity-20 pointer-events-none"
        animate={{ rotate: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Title with underline */}
          <div className="relative inline-block mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600">
              About Us
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-primary rounded-full" />
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed mb-8">
            Fifteen years of experience in real estate, excellent customer service and a
            commitment to work hard, listen and follow through. We provide quality services to
            build relationships with clients and, more importantly, maintain those relationships
            by communicating effectively.
          </p>

          {/* Learn More Button */}
          <Link
            to="/about"
            className="inline-block px-8 py-3 border-2 border-gray-800 text-gray-800 font-medium rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300"
          >
            LEARN MORE
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
