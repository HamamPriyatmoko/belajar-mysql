import { createImage, getAllImage } from '../model/imageModel.js';

export const storeImage = async (files) => {
  try {
    const { image, photos } = files;

    const imageOriginName = image ? image[0].originalname : null;
    const photoOriginName = photos ? photos[0].originalname : null;
    const imagePath = image ? image[0].filename : null;
    const photoPath = photos ? photos[0].filename : null;

    const result = await createImage(imageOriginName, photoOriginName, imagePath, photoPath);

    return result;
  } catch (error) {}
};
