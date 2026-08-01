import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Clear existing data
  await prisma.reservation.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.restaurantConfig.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Initial Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@restaurant.com',
      passwordHash: hashedPassword,
      name: 'Chef Ejecutivo Admin',
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // 3. Create Restaurant Branding Configuration
  const config = await prisma.restaurantConfig.create({
    data: {
      name: 'La Trattoria Bella Vista',
      logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&auto=format&fit=crop&q=80',
      primaryColor: '#e11d48',
      secondaryColor: '#0f172a',
      address: 'Av. Costanera #456, Distrito Gourmet',
      phone: '+56 9 8765 4321',
      email: 'reservas@latrattoria.com',
      description: 'Auténtica cocina italiana de autor con ingredientes seleccionados y ambiente acogedor.',
    },
  });
  console.log('✅ Restaurant config created:', config.name);

  // 4. Create Categories
  const catEntradas = await prisma.category.create({
    data: { name: 'Entradas', slug: 'entradas', order: 1 },
  });
  const catPrincipales = await prisma.category.create({
    data: { name: 'Platos Principales', slug: 'platos-principales', order: 2 },
  });
  const catPostres = await prisma.category.create({
    data: { name: 'Postres', slug: 'postres', order: 3 },
  });
  const catBebidas = await prisma.category.create({
    data: { name: 'Bebidas & Vinos', slug: 'bebidas-y-vinos', order: 4 },
  });
  console.log('✅ Categories created');

  // 5. Create Sample Products
  await prisma.product.createMany({
    data: [
      {
        name: 'Bruschetta Tradizionale',
        description: 'Pan de campo tostado con tomates concassé, albahaca fresca, ajo y aceite de oliva virgen extra.',
        price: 8500,
        imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&auto=format&fit=crop&q=80',
        categoryId: catEntradas.id,
        isAvailable: true,
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: false,
      },
      {
        name: 'Carpaccio de Res con Alcaparras',
        description: 'Finas láminas de lomo vetado, queso parmesano en lajas, rúcula fresca y emulsión de limón.',
        price: 12900,
        imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
        categoryId: catEntradas.id,
        isAvailable: true,
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: true,
      },
      {
        name: 'Risotto ai Funghi Porcini',
        description: 'Arroz Carnaroli cremoso con selección de hongos porcini, vino blanco y trufa negra.',
        price: 16500,
        imageUrl: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=80',
        categoryId: catPrincipales.id,
        isAvailable: true,
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: true,
      },
      {
        name: 'Lasagna della Nonna',
        description: 'Láminas de pasta fresca intercaladas con abundante ragú de carne, salsa bechamel y mozzarella gratinada.',
        price: 14900,
        imageUrl: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&auto=format&fit=crop&q=80',
        categoryId: catPrincipales.id,
        isAvailable: true,
        isVegetarian: false,
        isVegan: false,
        isGlutenFree: false,
      },
      {
        name: 'Tiramisú Clásico de Venecia',
        description: 'Bizcocho savoiardi impregnado en espresso italiano, capas de queso mascarpone y cacao amargo.',
        price: 6900,
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80',
        categoryId: catPostres.id,
        isAvailable: true,
        isVegetarian: true,
        isVegan: false,
        isGlutenFree: false,
      },
      {
        name: 'Copa de Vino Chianti Classico DOCG',
        description: 'Vino tinto italiano profundo, con notas a cereza madura y sutil toques de roble.',
        price: 5500,
        imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80',
        categoryId: catBebidas.id,
        isAvailable: true,
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
      },
    ],
  });
  console.log('✅ Products created');

  // 6. Create Demo Reservation
  await prisma.reservation.create({
    data: {
      customerName: 'Carlos Mendoza',
      customerEmail: 'carlos@example.com',
      customerPhone: '+56 9 9988 7766',
      date: '2026-08-15',
      time: '20:30',
      partySize: 4,
      status: 'PENDING',
      notes: 'Mesa cerca de la ventana si es posible. Celebración de aniversario.',
    },
  });
  console.log('✅ Demo reservation created');

  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
