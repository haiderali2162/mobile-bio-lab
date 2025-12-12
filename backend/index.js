import express from 'express';
import cors from 'cors';
import authRegisterRouter from './routes/AuthRoutes.js';
import sampleCollectionRouter from './routes/SampleCollectionRoutes.js';
import userRouter from './routes/UserRoutes.js';
import adminRouter from './routes/AdminRoutes.js';
// import sampleCollectionRouter from './routes/SampleCollectionRoutes.js';
// import dotenv from 'dotenv';
// import router from './routes/index.js';
// import { js } from '@eslint/js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRegisterRouter);
app.use('/samplecollection', sampleCollectionRouter);
app.use('/user', userRouter);
app.use('/admin', adminRouter);
app.use('/uploads', express.static('uploads'));

app.listen(process.env.PORT, () => {
    console.log('Server is running on port', process.env.PORT);
});