import { connectDB } from "../../../../lib/db";
import { Student } from "../../../../models/students.models";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectDB();
    const { name, certificateNo } = await req.json();

    const student = await Student.findOne({
       fullName: { $regex: new RegExp(`^${name.trim()}$`, "i") }, // case-insensitive
      certificateNo: certificateNo.trim(),
    });

    if (!student) {
      return NextResponse.json({ success: false, message: "Certificate not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, student }, { status: 200 });
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}
