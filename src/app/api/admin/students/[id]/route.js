import { connectDB } from '../../../../../lib/db';
import { Student } from '../../../../../models/students.models';
import { NextResponse } from 'next/server';

export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = params;
    await Student.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Student deleted' });
  } catch (error) {
    console.error('Error deleting student:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const body = await request.json();
    const { id } = params;
    const updatedStudent = await Student.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json({ success: true, student: updatedStudent });
  } catch (error) {
    console.error("Error updating student:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}