import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const WhyChooseUs = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const features = [
    {
      icon: '/(Icons)/home.svg',
      title: 'Potential ROI',
      description: 'Whether you are selling or buying a home or assessing your current home in any way, we can help you through potential real estate investments.',
    },
    {
      icon: '/(Icons)/paintbrush-2.svg',
      title: 'Design',
      description: 'Our in-house architects and interior designers create stunning spaces that guide through your design options and outstanding construction to complete the home sale.',
    },
    {
      icon: '/(Icons)/circle-dollar-sign.svg',
      title: 'Marketing',
      description: 'Using our network, advertisement, and social media outreach, we develop a marketing plan as soon as your home is ready for sale.',
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden" ref={ref}>
      {/* Floating Decorative Shapes - connecting from Hero */}
      <motion.img 
        src="/(shapes)/Ellipse 7.svg" 
        alt="" 
        className="absolute -left-8 top-10 w-24 opacity-30 pointer-events-none"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 7-1.svg" 
        alt="" 
        className="absolute left-10 top-40 w-16 opacity-20 pointer-events-none"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 8.svg" 
        alt="" 
        className="absolute right-20 top-10 w-4 opacity-60 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 10.svg" 
        alt="" 
        className="absolute right-1/4 top-1/3 w-6 opacity-40 pointer-events-none"
        animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 17.svg" 
        alt="" 
        className="absolute left-1/3 bottom-1/4 w-8 opacity-30 pointer-events-none"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 18.svg" 
        alt="" 
        className="absolute right-0 bottom-20 w-20 opacity-25 pointer-events-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 19.svg" 
        alt="" 
        className="absolute left-1/4 top-20 w-5 opacity-35 pointer-events-none"
        animate={{ y: [0, 12, 0], x: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 20.svg" 
        alt="" 
        className="absolute right-10 top-1/2 w-6 opacity-30 pointer-events-none"
        animate={{ scale: [1, 1.2, 1], y: [0, 8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 21.svg" 
        alt="" 
        className="absolute left-0 bottom-1/3 w-14 opacity-20 pointer-events-none"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 22.svg" 
        alt="" 
        className="absolute right-1/3 bottom-10 w-4 opacity-45 pointer-events-none"
        animate={{ x: [0, 10, 0], y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      />
      <motion.img 
        src="/(shapes)/Ellipse 23.svg" 
        alt="" 
        className="absolute left-1/2 top-10 w-3 opacity-50 pointer-events-none"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      />
      <motion.img 
        src="/(shapes)/Group 1.svg" 
        alt="" 
        className="absolute left-5 bottom-40 w-12 opacity-15 pointer-events-none"
        animate={{ rotate: [0, 5, 0], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img 
        src="/(shapes)/Group 1000001645.svg" 
        alt="" 
        className="absolute right-5 top-1/3 w-16 opacity-15 pointer-events-none"
        animate={{ rotate: [0, -5, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <div className="container mx-auto px-4 md:px-6">
        {/* Not Your Average Realtor Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
              Not Your Average Realtor
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We will share all your options, our exclusive secrets, and a time-tested design and effective marketing to get homeowners top dollar on the market.
            </p>
          </motion.div>

          {/* Right - Circular Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-80 lg:h-[420px]"
          >
            {/* Large circular ring outline - background */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full border-[20px] border-gray-100 pointer-events-none" />
            
            {/* Decorative blue dot - top */}
            <div className="absolute -top-2 right-1/3 w-4 h-4 bg-blue-500 rounded-full z-10" />
            
            {/* Large circular image - top right */}
            <div className="absolute top-4 right-4 w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-xl z-20">
              <img 
                src="/(Images)/Ellipse 11.svg" 
                alt="Team member"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Medium circular image - bottom right */}
            <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl z-30">
              <img 
                src="/(Images)/Ellipse 13.svg" 
                alt="Happy clients"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Orange dot - center */}
            <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-orange-500 rounded-full z-10" />
          </motion.div>
        </div>

        {/* Why Choose Us Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-16 relative"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600">
            Why Choose Us?
          </h2>
          {/* Blue dot */}
          <div className="absolute -right-4 top-0 w-3 h-3 bg-blue-500 rounded-full hidden lg:block" />
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8 relative"
        >
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 group"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-12 h-12 text-blue-500"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-semibold text-blue-600 mb-4">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Navigation arrow */}
          {/* <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
            <button className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
