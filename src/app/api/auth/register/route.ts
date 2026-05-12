import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const { name, fullname, email, password, age, description, experience } = await req.json();

    if (!name || !fullname || !email || !password) {
      return NextResponse.json({ error: 'Please fill all required fields' }, { status: 400 });
    }

    await dbConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      fullname,
      email,
      password: hashedPassword,
      age: Number(age) || null,
      description,
      experience
    });

    return NextResponse.json({ message: 'User registered successfully', user: { id: newUser._id, email: newUser.email } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}
