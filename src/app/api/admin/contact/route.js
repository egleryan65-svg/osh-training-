// api/admin/contact/route.js
import { connectDB } from "../../../../lib/db";
import Contact from "../../../../models/contact.model";

export const POST = async (req) => {
  try {
    await connectDB();
    const body = await req.json();

    const newContact = new Contact({
      name: body.name,
      phone: body.phone,
      email: body.email,
      message: body.message,
    });

    await newContact.save();

    return new Response(JSON.stringify({ success: true, message: "Message sent successfully" }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    return new Response(JSON.stringify({ success: false, message: "Failed to send message" }), {
      status: 500,
    });
  }
};

export const GET = async () => {
  try {
    await connectDB();
    const messages = await Contact.find().sort({ createdAt: -1 });
    return new Response(JSON.stringify(messages), { status: 200 });
  } catch (error) {
    console.error("Error fetching contact data:", error);
    return new Response(JSON.stringify({ success: false, message: "Failed to fetch contact data" }), {
      status: 500,
    });
  }
};