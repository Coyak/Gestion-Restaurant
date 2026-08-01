import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

const VALID_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'];

export const createReservation = async (req: Request, res: Response) => {
  try {
    const { customerName, customerEmail, customerPhone, date, time, partySize, notes } = req.body;

    if (!customerName || !customerEmail || !customerPhone || !date || !time || !partySize) {
      return res.status(400).json({ message: 'Todos los campos obligatorios deben ser completados.' });
    }

    const reservation = await prisma.reservation.create({
      data: {
        customerName,
        customerEmail,
        customerPhone,
        date,
        time,
        partySize: Number(partySize),
        notes: notes || null,
        status: 'PENDING',
      },
    });

    return res.status(201).json({
      message: '¡Reserva recibida con éxito! Te contactaremos para confirmar.',
      reservation,
    });
  } catch (error) {
    console.error('Error al crear reserva:', error);
    return res.status(500).json({ message: 'Error al registrar la reserva.' });
  }
};

export const getReservations = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;

    const where: any = {};
    if (status && typeof status === 'string' && VALID_STATUSES.includes(status)) {
      where.status = status;
    }

    const reservations = await prisma.reservation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.json(reservations);
  } catch (error) {
    console.error('Error al obtener reservas:', error);
    return res.status(500).json({ message: 'Error al obtener la lista de reservas.' });
  }
};

export const updateReservationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || typeof status !== 'string' || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Estado de reserva no válido.' });
    }

    const reservation = await prisma.reservation.update({
      where: { id },
      data: { status },
    });

    return res.json(reservation);
  } catch (error) {
    console.error('Error al actualizar estado de reserva:', error);
    return res.status(500).json({ message: 'Error al actualizar la reserva.' });
  }
};
