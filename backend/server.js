import express from 'express';
const app = express();
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';

// routes
import authRoutes from './routes/authRoutes.js'

app.use(express.json());
app.use(cors());
app.use(cookieParser());

dotenv.config();
const PORT = process.env.PORT || 50000;

// get information details
app.use("/api/v2/auth", authRoutes);

app.listen(PORT, () => {
    console.log(`Listing the connection ${PORT}`);
})