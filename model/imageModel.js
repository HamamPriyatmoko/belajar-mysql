import connectionPool from '../libs/db.js';

export const createImage = async (nameImage, namePhoto, image, photos) => {
  const sql =
    'INSERT INTO `gambars`(`nama_image`, `image_url`, `photos_url`, `nama_photo`) VALUES (?, ?, ?, ?)';
  const values = [nameImage, image, photos, namePhoto];
  const [result] = await connectionPool.execute(sql, values);
  const { affectedRows, insertId } = result;

  return { affectedRows, insertId };
};

export const getAllImage = async () => {
  const [rows] = await connectionPool.query('select * from gambars');
  return { rows };
};
