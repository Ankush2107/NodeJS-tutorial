import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRouter from "./routes/userRoutes.js"
import { errorHandler } from './Middleware/errorMiddleware.js';
dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/users', userRouter);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`)
})