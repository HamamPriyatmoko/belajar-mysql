import multer from 'multer';
import path from 'path';
import connectionCoba from './db.js';

// async function store(file, uniqueSuffix, ext) {

//   console.log('Ini hasil database', result);
//   return result;
// }

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: async function (req, file, cb) {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  },
});

const upload = multer({ storage, limits: { fileSize: 4194304 } });

export default upload;
