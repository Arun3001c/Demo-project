const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  link: { type: String, default: '' },
  image: {
    data: Buffer,
    contentType: String,
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  }, // Image can be stored as binary (legacy) or as Cloudinary info (url + public_id)
}, { timestamps: true });

module.exports = mongoose.model("Project", ProjectSchema);
