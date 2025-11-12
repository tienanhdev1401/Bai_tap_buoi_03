import express, { Application } from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import configViewEngine from './config/viewEngine';
import connectDB from './config/configdb';
import initWebRoutes from './routes/web';

dotenv.config();

const app: Application = express();

// Cau hinh view engine (EJS)
configViewEngine(app);

// Cau hinh body parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Ket noi MongoDB
connectDB().catch((error: unknown) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Khoi tao cac route web
initWebRoutes(app);

// Khoi dong server
const port = Number(process.env.PORT) || 6969;
app.listen(port, () => {
  console.log(`✅ Backend Nodejs is running on the port : ${port}`);
});
