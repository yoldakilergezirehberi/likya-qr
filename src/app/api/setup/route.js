import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const adminCount = await prisma.admin.count();
    
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await prisma.admin.create({
        data: {
          username: 'admin',
          passwordHash: hashedPassword,
        },
      });
      return NextResponse.json({ success: true, message: 'Admin user created successfully (admin / admin123)' });
    }
    
    return NextResponse.json({ success: true, message: 'Database is already setup.' });
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
