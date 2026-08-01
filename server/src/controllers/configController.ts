import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getConfig = async (_req: Request, res: Response) => {
  try {
    let config = await prisma.restaurantConfig.findFirst();

    if (!config) {
      config = await prisma.restaurantConfig.create({
        data: {
          name: 'La Trattoria Bella Vista',
          logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&auto=format&fit=crop&q=80',
          primaryColor: '#e11d48',
          secondaryColor: '#0f172a',
          address: 'Av. Costanera #456',
          phone: '+56 9 8765 4321',
          email: 'contacto@latrattoria.com',
          description: 'Auténtica cocina gastronómica.',
        },
      });
    }

    return res.json(config);
  } catch (error) {
    console.error('Error al obtener configuración:', error);
    return res.status(500).json({ message: 'Error al obtener la configuración del restaurante.' });
  }
};

export const updateConfig = async (req: Request, res: Response) => {
  try {
    const { name, logoUrl, primaryColor, secondaryColor, address, phone, email, description } = req.body;

    let config = await prisma.restaurantConfig.findFirst();

    if (!config) {
      config = await prisma.restaurantConfig.create({
        data: { name, logoUrl, primaryColor, secondaryColor, address, phone, email, description },
      });
    } else {
      config = await prisma.restaurantConfig.update({
        where: { id: config.id },
        data: { name, logoUrl, primaryColor, secondaryColor, address, phone, email, description },
      });
    }

    return res.json(config);
  } catch (error) {
    console.error('Error al actualizar configuración:', error);
    return res.status(500).json({ message: 'Error al actualizar la configuración.' });
  }
};
