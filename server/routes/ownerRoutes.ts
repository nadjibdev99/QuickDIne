import {Router} from "express";
import { getOwnerRestaurant, createOwnerRestaurant, updateOwnerRestaurant, getOwnerBookings, updateBookingStatus,  } from "../controllers/ownerController.js";
import upload from "../config/multer.js";
const ownerRouter = Router();
import { protect, ownerOnly } from "../middlewares/auth.js";

ownerRouter.use(protect); // Apply authentication middleware to all routes
ownerRouter.use(ownerOnly); // Apply owner-only middleware to all routes

ownerRouter.get("/restaurant", getOwnerRestaurant);
ownerRouter.post("/restaurant", upload.single("image"), createOwnerRestaurant);
ownerRouter.put("/restaurant", upload.single("image"), updateOwnerRestaurant);
ownerRouter.get("/bookings", getOwnerBookings);
ownerRouter.put("/bookings/:id/status", updateBookingStatus);

export default ownerRouter;