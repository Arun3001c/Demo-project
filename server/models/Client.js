const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  testimonial: { type: String, required: true },
  rating: { type: Number, default: 5 },
  // Store image binary in MongoDB with content type OR provide Cloudinary url + public_id
  image: {
    data: Buffer,
    contentType: String,
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
}, { timestamps: true });

module.exports = mongoose.model("Client", ClientSchema);
