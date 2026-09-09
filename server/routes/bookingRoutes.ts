import {Router} from 'express';
import { protect } from '../middlewares/auth.js';
import { createBooking, getMyBookings, cancelBooking } from '../controllers/bookingControlller.js';

const bookingRouter = Router();

bookingRouter.post('/', protect, createBooking);
bookingRouter.get('/my', protect, getMyBookings);
bookingRouter.post('/:id/cancel', protect, cancelBooking);

export default bookingRouter;