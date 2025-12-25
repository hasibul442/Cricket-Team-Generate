import connectDB from '@/lib/mongodb';
import Captain from '@/models/Captain';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    const captains = await Captain.find().select('-password');
    return NextResponse.json({ success: true, data: captains });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
