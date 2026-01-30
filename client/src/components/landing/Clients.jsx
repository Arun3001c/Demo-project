import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { clientService } from '../../services';
import { LoadingSpinner } from '../common';

const API_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await clientService.getAll();
        const clientsList = Array.isArray(data) ? data : data?.data || data?.payload || [];
        setClients(clientsList);
      } catch (err) {
        console.error('Error fetching clients:', err);
        setClients([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200';
    if (image.startsWith('http')) return image;
    return `${API_URL}${image}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="clients" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            Our <span className="text-primary">Happy Clients</span>
          </h2>
          <p className="section-description">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        {/* Clients Grid */}
        {loading ? (
          <LoadingSpinner text="Loading testimonials..." />
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {clients.map((client) => (
              <motion.div
                key={client._id}
                variants={cardVariants}
                className="bg-gray-50 rounded-2xl p-8 relative group hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-primary/20 group-hover:text-primary/40 transition-colors">
                  <FaQuoteLeft size={40} />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className={`${
                        index < (client.rating || 5) ? 'text-primary' : 'text-gray-300'
                      } transition-colors`}
                    />
                  ))}
                </div>

                {/* Testimonial */}
                <p className="text-gray-600 mb-6 line-clamp-4">"{client.testimonial}"</p>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={getImageUrl(client.image)}
                    alt={client.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200';
                    }}
                  />
                  <div>
                    <h4 className="font-semibold text-secondary">{client.name}</h4>
                    <p className="text-sm text-gray-500">{client.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Clients;
