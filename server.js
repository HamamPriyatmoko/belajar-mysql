import express from 'express';
import upload from './libs/multer.js';
import { createImage, getAllImage } from './model/imageModel.js';
const app = express();
const port = 3000;

app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.post(
  '/api/users',
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'photos', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { image, photos } = req.files;

      const imageOriginName = image ? image[0].originalname : null;
      const photoOriginName = photos ? photos[0].originalname : null;
      const imagePath = image ? image[0].filename : null;
      const photoPath = photos ? photos[0].filename : null;
      const result = await createImage(imageOriginName, photoOriginName, imagePath, photoPath);

      res.json({ data: result });
    } catch (error) {
      console.log(error);
    }
  },
);

app.get('/', async (req, res) => {
  const { rows } = await getAllImage();
  res.json({ message: 'succes', data: rows });
});

app.listen(port, () => {
  console.log(`Aplication running in port ${port}`);
});
