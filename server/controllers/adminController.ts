import { Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth.js";
import { Restaurant } from "../models/Restaurant.js";
import { User } from "../models/User.js";
import { Booking } from "../models/Booking.js";


// get all the restaurants for admin management
// GET/ api/admin/restaurants
export const getAllRestaurants = async (req: Request, res: Response): Promise<void> => {
    try{
        const restautants = await Restaurant.find({}).populate("owner", "name email phone").sort({createdAt: -1});
        res.json(restautants);
    }catch(error: any){
        console.error("Error fetching restaurants: ", error);
        res.status(500).json({ message: error.message });
    }
}


// approve/reject a restaurant profile
// PUT/ api/admin/restaurants/:id/approve
export const approveRestaurant = async (req: Request, res: Response): Promise<void> => {
    try{
        const status = req.body.status; // expecting status to be 'approved' or 'rejected'
        if(!status || !['approved', 'rejected', 'pending'].includes(status)){
            res.status(400).json({ message: "Invalid status. Please provide 'approved', 'rejected', or 'pending'." });
            return;
        }
        const restaurant = await Restaurant.findById(req.params.id);
        if(!restaurant){
            res.status(404).json({ message: "Restaurant not found." });
            return;
        }
        restaurant.status = status;
        await restaurant.save();
        res.json({ message: `Restaurant has been ${status}.`, restaurant });
    }catch(error: any){
        console.error("Error approving restaurant: ", error);
        res.status(500).json({ message: error.message });
    }
}



// get system statistics for admin dashboard
// GET/ api/admin/stats
export const getSystemStats = async (req: Request, res: Response): Promise<void> => {
    try{
        const totalUsers = await User.countDocuments({role: "user"});
        const totalOwners = await User.countDocuments({role: "owner"});
        const totalBookings = await Booking.countDocuments({});
        const totalRestaurants = await Restaurant.countDocuments({});

        //get latest 10 bookings
        const latestBookings = await Booking.find({}).sort({createdAt: -1}).limit(10).populate("user", "name email").populate("restaurant", "name");
        res.json({
            users: 
            { totalUsers, totalOwners, total: totalUsers + totalOwners },
            restaurants: { totalRestaurants },
            bookings: { totalBookings, latest: latestBookings }
        });
    }catch(error: any){
        console.error("Error fetching system stats: ", error);
        res.status(500).json({ message: error.message });
    }
}