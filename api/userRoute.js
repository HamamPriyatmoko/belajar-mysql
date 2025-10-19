import express from 'express';
import upload from '../libs/multer.js';
import { storeImage } from '../controllers/imageController.js';

export const userRoute = express.Router();

userRoute.post(
  '/api/users',
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'photos', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const files = req.files;
      const result = await storeImage(files);
      res.json({ message: 'success', data: result });
    } catch (error) {
      console.log(error);
    }
  },
);
