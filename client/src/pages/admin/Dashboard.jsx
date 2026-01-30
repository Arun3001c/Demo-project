import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiFolder, FiUsers, FiMail, FiSend, FiTrendingUp, FiEye } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { projectService, clientService, contactService, newsletterService } from '../../services';

const Dashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    clients: 0,
    contacts: 0,
    subscribers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentContacts, setRecentContacts] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, clientsRes, contactsRes, newsletterRes] = await Promise.all([
          projectService.getAll(),
          clientService.getAll(),
          contactService.getAll(),
          newsletterService.getAll(),
        ]);

        const projects = Array.isArray(projectsRes) ? projectsRes : projectsRes?.data || [];
        const clients = Array.isArray(clientsRes) ? clientsRes : clientsRes?.data || [];
        const contacts = Array.isArray(contactsRes) ? contactsRes : contactsRes?.data || [];
        const subscribers = Array.isArray(newsletterRes) ? newsletterRes : newsletterRes?.data || [];

        setStats({
          projects: projects.length,
          clients: clients.length,
          contacts: contacts.length,
          subscribers: subscribers.length,
        });

        // Get recent contacts (sorted by date desc)
        if (contacts.length) {
          const sorted = [...contacts].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));
          setRecentContacts(sorted.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: 'Total Projects',
      value: stats.projects,
      icon: FiFolder,
      color: 'bg-blue-500',
      link: '/admin/projects',
    },
    {
      label: 'Happy Clients',
      value: stats.clients,
      icon: FiUsers,
      color: 'bg-green-500',
      link: '/admin/clients',
    },
    {
      label: 'Contact Messages',
      value: stats.contacts,
      icon: FiMail,
      color: 'bg-purple-500',
      link: '/admin/contacts',
    },
    {
      label: 'Newsletter Subscribers',
      value: stats.subscribers,
      icon: FiSend,
      color: 'bg-primary',
      link: '/admin/newsletter',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-3 border-gray-200 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary">Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here's an overview of your website.</p>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {statCards.map((stat) => (
          <motion.div key={stat.label} variants={cardVariants}>
            <Link
              to={stat.link}
              className="block bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <FiTrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-3xl font-bold text-secondary mb-1">{stat.value}</p>
              <p className="text-gray-500">{stat.label}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-card overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-secondary">Recent Contact Messages</h2>
          <Link
            to="/admin/contacts"
            className="text-primary hover:underline text-sm font-medium flex items-center gap-1"
          >
            View All <FiEye className="w-4 h-4" />
          </Link>
        </div>

        {recentContacts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <FiMail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No contact messages yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentContacts.map((contact) => (
              <div key={contact._id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-secondary">{contact.fullName || contact.name}</h4>
                    </div>
                    <p className="text-sm text-gray-500">{contact.email}</p>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-1">{contact.subject}</p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {new Date(contact.date || contact.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
