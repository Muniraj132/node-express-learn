import express from 'express';
import dotenv from 'dotenv';
import router from './src/app.js';
import connectDB from './src/config/config.js';
const app = express();

dotenv.config();
app.use(express.json());

app.use('/', router);
connectDB();


app.listen(process.env.PORT, () =>
    console.log('Server is running')
);