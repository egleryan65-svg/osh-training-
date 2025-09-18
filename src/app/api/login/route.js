import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/db';
import { Admin } from '../../../models/Admin.model';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await Admin.findOne({ email });

  if (!user) {
    return NextResponse.json({ error: "Invalid email" }, { status: 401 });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = jwt.sign(
    { email: user.email, role: user.role, id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  const res = NextResponse.json(
    { message: "Login successful", email: user.email, role: user.role, id: user._id },
    { status: 200 }
  );

  res.cookies.set("adminToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  return res;
}
