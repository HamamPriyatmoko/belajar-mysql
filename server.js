import express from 'express';
import { userRoute } from './api/userRoute.js';
import { publicRouter } from './api/publicRoute.js';
const app = express();
const port = 3000;

app.use(express.json());
app.use(userRoute);
app.use(publicRouter);
app.use('/uploads', express.static('uploads'));

app.listen(port, () => {
  console.log(`Aplication running in port ${port}`);
});
