import express from 'express';
import { getAllImage } from '../model/imageModel.js';

export const publicRouter = express.Router();

publicRouter.get('/api/public', async (req, res) => {
  const { rows } = await getAllImage();
  res.json({ message: 'succes', data: rows });
});
