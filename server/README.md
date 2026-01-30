Cloudinary integration

This project now supports uploading images to Cloudinary.

Environment variables (add to `.env`):
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET

How it works
- POST /api/projects (multipart/form-data) - field `image` will be uploaded to Cloudinary and the returned `image` value in JSON will be the Cloudinary HTTPS URL.
- PUT /api/projects/:id (multipart/form-data) - uploads a new image to Cloudinary and deletes the previous one (if any).
- DELETE /api/projects/:id - deletes the cloud image (if any) before removing the document.

Same behaviour applies to `/api/clients` endpoints.

Notes
- Existing images stored as binary in the DB remain supported. They are still served at `/api/projects/:id/image` and `/api/clients/:id/image`.
- Make sure you add Cloudinary credentials to your `.env` before starting the server.

Example curl (create project with image):

curl -X POST http://localhost:5000/api/projects \
  -F "title=My Project" \
  -F "description=Test" \
  -F "category=Web" \
  -F "image=@/path/to/image.jpg"