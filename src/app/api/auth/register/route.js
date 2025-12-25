import connectDB from '@/lib/mongodb';
import Captain from '@/models/Captain';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { name, email, password } = body;
    
    if (!name || !email || !password) {
      return NextResponse.json({ success: false, error: 'Please provide all fields' }, { status: 400 });
    }
    
    const existingCaptain = await Captain.findOne({ $or: [{ email }, { name }] });
    
    if (existingCaptain) {
      return NextResponse.json({ success: false, error: 'Captain already exists' }, { status: 400 });
    }
    
    const captain = await Captain.create({ name, email, password });
    
    return NextResponse.json({ 
      success: true, 
      data: {
        id: captain._id,
        name: captain.name,
        email: captain.email
      }
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
