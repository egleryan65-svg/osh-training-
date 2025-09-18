import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import { Admin } from "../../../models/Admin.model";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();

  const existingUser = await Admin.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const subAdmin = new Admin({
    email,
    password: hashedPassword,
    role: "sub-admin"
  });

  await subAdmin.save();

  return NextResponse.json({ message: "Sub-admin created successfully" }, { status: 201 });
}
