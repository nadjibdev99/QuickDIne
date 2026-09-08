import { Router } from "express";
import { getRestaurants, getFeaturedRestaurants, getRestaurantAvailability, getRestaurantBySlug } from "../controllers/restaurantController.js";

const restaurantRouter = Router();

restaurantRouter.get('/', getRestaurants);
restaurantRouter.get('/featured', getFeaturedRestaurants);
restaurantRouter.get('/:id', getRestaurantAvailability);
restaurantRouter.get('/:slug', getRestaurantBySlug);

export default restaurantRouter;