import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-minemate';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return NextResponse.json({ notifications: [] });

    const decoded: any = jwt.verify(token, JWT_SECRET);
    if (decoded.role === 'admin' && decoded.id === 'admin-hardcoded') {
      return NextResponse.json({ notifications: [] }); // Admin doesn't have custom notifications for now
    }

    await dbConnect();
    const notifications = await Notification.find({ userId: decoded.id }).sort({ createdAt: -1 }).limit(20);
    
    return NextResponse.json({ notifications });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
  }
}
