const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadBuffer(buffer, folder = 'leadgen') {
  const dataUri = `data:image/*;base64,${buffer.toString('base64')}`;
  const res = await cloudinary.uploader.upload(dataUri, { folder });
  return { url: res.secure_url, public_id: res.public_id };
}

async function destroy(public_id) {
  if (!public_id) return;
  await cloudinary.uploader.destroy(public_id);
}

module.exports = { cloudinary, uploadBuffer, destroy };