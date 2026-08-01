import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { categoryId, availableOnly, search } = req.query;

    const where: any = {};

    if (categoryId && typeof categoryId === 'string') {
      where.categoryId = categoryId;
    }

    if (availableOnly === 'true') {
      where.isAvailable = true;
    }

    if (search && typeof search === 'string') {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(products);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return res.status(500).json({ message: 'Error al obtener la lista de productos.' });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      price,
      imageUrl,
      categoryId,
      isAvailable,
      isVegetarian,
      isVegan,
      isGlutenFree,
    } = req.body;

    if (!name || !description || price === undefined || !categoryId) {
      return res.status(400).json({ message: 'Faltan campos obligatorios para el producto.' });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: Number(price),
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
        categoryId,
        isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true,
        isVegetarian: Boolean(isVegetarian),
        isVegan: Boolean(isVegan),
        isGlutenFree: Boolean(isGlutenFree),
      },
      include: { category: true },
    });

    return res.status(201).json(product);
  } catch (error) {
    console.error('Error al crear producto:', error);
    return res.status(500).json({ message: 'Error al crear el producto.' });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      price,
      imageUrl,
      categoryId,
      isAvailable,
      isVegetarian,
      isVegan,
      isGlutenFree,
    } = req.body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price !== undefined && { price: Number(price) }),
        ...(imageUrl && { imageUrl }),
        ...(categoryId && { categoryId }),
        ...(isAvailable !== undefined && { isAvailable: Boolean(isAvailable) }),
        ...(isVegetarian !== undefined && { isVegetarian: Boolean(isVegetarian) }),
        ...(isVegan !== undefined && { isVegan: Boolean(isVegan) }),
        ...(isGlutenFree !== undefined && { isGlutenFree: Boolean(isGlutenFree) }),
      },
      include: { category: true },
    });

    return res.json(product);
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    return res.status(500).json({ message: 'Error al actualizar el producto.' });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    return res.json({ message: 'Producto eliminado con éxito.' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    return res.status(500).json({ message: 'Error al eliminar el producto.' });
  }
};
