import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About Projects', href: '#projects' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    { label: 'Consultation', href: '#' },
    { label: 'Design', href: '#' },
    { label: 'Marketing', href: '#' },
    { label: 'Real Estate', href: '#' },
  ];

  const socialLinks = [
    { icon: '/(Icons)/twitter.svg', href: 'https://twitter.com', label: 'Twitter' },
    { icon: '/(Icons)/Linkedin.svg', href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: '/(Icons)/facebook.svg', href: 'https://facebook.com', label: 'Facebook' },
    { icon: '/(Icons)/insta.svg', href: 'https://instagram.com', label: 'Instagram' },
  ];

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-secondary text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <a href="/" className="flex items-center gap-3 mb-6">
              <img 
                src="/(Images)/logo.svg" 
                alt="Real Trust Logo" 
                className="h-10 w-auto"
              />
              {/* // <span className="text-xl font-bold">
              //   Real <span className="text-primary">Trust</span>
              // </span> */}
            </a>
            <p className="text-gray-400 mb-6">
              We help you find your dream home through expert consultation, design, 
              and marketing services. Transform your real estate vision into reality.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center
                    hover:bg-primary transition-all"
                  aria-label={social.label}
                >
                  <img src={social.icon} alt={social.label} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  123 Real Estate Avenue, Property City, PC 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+15551234567" className="text-gray-400 hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:hello@realtrust.com" className="text-gray-400 hover:text-primary transition-colors">
                  hello@realtrust.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Real Trust. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Made with <FaHeart className="text-primary" /> using MERN Stack
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
