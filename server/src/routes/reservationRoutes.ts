import { Router } from 'express';
import {
  createReservation,
  getReservations,
  updateReservationStatus,
} from '../controllers/reservationController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/', createReservation);
router.get('/', authenticateToken, getReservations);
router.patch('/:id/status', authenticateToken, updateReservationStatus);

export default router;
