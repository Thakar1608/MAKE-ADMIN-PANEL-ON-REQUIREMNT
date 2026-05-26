import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
import connectDB from './config/db.js';
import userRoutes from './routes/userRouts.js';
import productRoutes from './routes/productRouts.js';

dotenv.config();

const app = express();


const PORT = process.env.PORT || 5000;


connectDB();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


app.use('/api/user', userRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send("Server is working.!!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});