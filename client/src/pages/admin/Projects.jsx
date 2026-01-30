import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiExternalLink, FiFolder } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { projectService } from '../../services';
import { Modal, FormInput, FormTextarea, ImageUpload, LoadingSpinner } from '../../components/common';

const API_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    link: '',
    image: null,
  });
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await projectService.getAll();
      console.log('GET /projects response:', data);
      // server normally returns an array but handle other shapes defensively
      let projectsList = [];
      if (Array.isArray(data)) {
        projectsList = data;
      } else if (Array.isArray(data?.data)) {
        projectsList = data.data;
      } else if (Array.isArray(data?.payload)) {
        // some APIs/clients return { payload: [...] }
        projectsList = data.payload;
      } else {
        console.warn('Unexpected /projects response shape, defaulting to empty array');
      }
      console.log('Parsed projects list:', projectsList);
      setProjects(projectsList);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      toast.error(error.response?.data?.message || error.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/300x200?text=No+Image';
    if (image.startsWith('http')) return image;
    return `${API_URL}${image}`;
  };

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        category: project.category,
        link: project.link || '',
        image: null,
      });
      setImagePreview(getImageUrl(project.image));
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        description: '',
        category: '',
        link: '',
        image: null,
      });
      setImagePreview('');
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProject(null);
    setFormData({ title: '', description: '', category: '', link: '', image: null });
    setImagePreview('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setFormLoading(true);
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      data.append('link', formData.link);
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingProject) {
        const updated = await projectService.update(editingProject._id, data);
        setProjects((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
        toast.success('Project updated successfully');
      } else {
        const created = await projectService.create(data);
        setProjects((prev) => [created, ...prev]);
        toast.success('Project created successfully');
      }

      handleCloseModal();
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Please login to perform this action');
        navigate('/admin/login');
        return;
      }
      toast.error(error.response?.data?.message || 'Failed to save project');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await projectService.delete(id);
      toast.success('Project deleted successfully');
      setProjects((prev) => prev.filter((p) => p._id !== id));
      setDeleteConfirm(null);
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Please login to perform this action');
        navigate('/admin/login');
        return;
      }
      toast.error('Failed to delete project');
    }
  };

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner text="Loading projects..." />;
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Projects</h1>
          <p className="text-gray-500">Manage your portfolio projects</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          <FiPlus className="w-5 h-5" />
          Add Project
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl">
          <FiFolder className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No projects found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project._id}
              className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="relative h-48">
                <img
                  src={getImageUrl(project.image)}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                  }}
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-secondary text-sm font-medium rounded-full">
                  {project.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-secondary mb-2">{project.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{project.description}</p>
                <div className="flex items-center justify-between">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm flex items-center gap-1"
                    >
                      <FiExternalLink className="w-4 h-4" /> View
                    </a>
                  )}
                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      onClick={() => handleOpenModal(project)}
                      className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <FiEdit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(project._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={editingProject ? 'Edit Project' : 'Add New Project'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Project Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter project title"
            required
          />

          <FormInput
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            placeholder="e.g., Web Development, Mobile App"
            required
          />

          <FormTextarea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe the project..."
            rows={4}
            required
          />

          <FormInput
            label="Project Link (Optional)"
            name="link"
            type="url"
            value={formData.link}
            onChange={handleInputChange}
            placeholder="https://example.com"
          />

          <ImageUpload
            label="Project Image"
            name="image"
            onChange={handleImageChange}
            preview={imagePreview}
          />

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleCloseModal}
              className="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formLoading}
              className="flex-1 py-3 bg-primary text-secondary font-semibold rounded-xl hover:bg-yellow-400 transition-colors disabled:opacity-50"
            >
              {formLoading ? 'Saving...' : editingProject ? 'Update Project' : 'Add Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Project"
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this project? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setDeleteConfirm(null)}
            className="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDelete(deleteConfirm)}
            className="flex-1 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Projects;
