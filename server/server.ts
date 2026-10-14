import "dotenv/config";
import express, { NextFunction, Request, Response } from 'express';
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import bookingRouter from './routes/bookingRoutes.js';
import ownerRouter from './routes/ownerRoutes.js';
import adminRouter from './routes/adminRoutes.js';
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 5000;

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/bookings', bookingRouter);
app.use('/api/owner', ownerRouter);
app.use('/api/admin', adminRouter);

// global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Unhandled Error: ", err);
    res.status(500).json({
         message: err.message || 'Internal Server Error', 
         stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
        });
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});