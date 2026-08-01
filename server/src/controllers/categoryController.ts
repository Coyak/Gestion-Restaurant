import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { order: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    });
    return res.json(categories);
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    return res.status(500).json({ message: 'Error al obtener categorías.' });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, slug, order } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'El nombre de la categoría es obligatorio.' });
    }

    const generatedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const category = await prisma.category.create({
      data: {
        name,
        slug: generatedSlug,
        order: order || 0,
      },
    });

    return res.status(201).json(category);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'Ya existe una categoría con este slug.' });
    }
    console.error('Error al crear categoría:', error);
    return res.status(500).json({ message: 'Error al crear la categoría.' });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, order } = req.body;

    const category = await prisma.category.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(slug && { slug }),
        ...(order !== undefined && { order }),
      },
    });

    return res.json(category);
  } catch (error) {
    console.error('Error al actualizar categoría:', error);
    return res.status(500).json({ message: 'Error al actualizar la categoría.' });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.category.delete({ where: { id } });
    return res.json({ message: 'Categoría eliminada con éxito.' });
  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    return res.status(500).json({ message: 'Error al eliminar la categoría.' });
  }
};
