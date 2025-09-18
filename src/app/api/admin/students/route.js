import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/db'
import { Student } from '../../../../models/students.models';
import { verifyJwt } from '../../../../utils/jwt';

export async function GET(req) {
  await connectDB();

  const token = req.cookies.get("adminToken")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const decoded = verifyJwt(token);
  if (!decoded) return NextResponse.json({ error: "Invalid token" }, { status: 403 });

  let students;
  if (decoded.role === "admin") {
    students = await Student.find();
  } else {
    students = await Student.find({ createdBy: decoded.id });
  }

  return NextResponse.json({ students }, { status: 200 });
}

export async function POST(req) {
  await connectDB();

  const token = req.cookies.get("adminToken")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const decoded = verifyJwt(token);
  if (!decoded) return NextResponse.json({ error: "Invalid token" }, { status: 403 });

  const body = await req.json();
  const student = new Student({
    ...body,
    createdBy: decoded.id, // save owner
  });

  await student.save();
  return NextResponse.json({ student }, { status: 201 });
}