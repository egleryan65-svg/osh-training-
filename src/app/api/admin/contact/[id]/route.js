import { connectDB } from '../../../../../lib/db';
import Contact from '../../../../../models/contact.model'; 

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    await Contact.findByIdAndDelete(params.id);
    return new Response(JSON.stringify({ message: 'Contact deleted' }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to delete contact' }), { status: 500 });
  }
}