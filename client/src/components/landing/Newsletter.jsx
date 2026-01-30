import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { newsletterService } from '../../services';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      const response = await newsletterService.subscribe(email);
      // server returns { message: 'Subscribed successfully' } on success
      if (response && response.message && !response.message.toLowerCase().includes('already')) {
        setSubscribed(true);
        setEmail('');
        toast.success(response.message || 'Successfully subscribed to our newsletter!');
      } else if (response && response.message && response.message.toLowerCase().includes('already')) {
        toast.error(response.message);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to subscribe. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section 
      className="py-16 relative"
      ref={ref}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-secondary/90" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Updated with Our <span className="text-primary">Newsletter</span>
          </h2>
          <p className="text-gray-300 mb-8">
            Subscribe to get the latest news, updates, and special offers delivered directly to your inbox.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-center gap-3 text-primary"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <FiCheck className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">Thanks for subscribing!</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400
                  focus:outline-none focus:border-primary focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 bg-primary text-secondary font-semibold rounded-full
                  hover:bg-yellow-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-secondary/30 border-t-secondary rounded-full animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    Subscribe
                    <FiSend className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
