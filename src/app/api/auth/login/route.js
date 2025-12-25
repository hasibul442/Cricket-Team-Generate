import connectDB from '@/lib/mongodb';
import Captain from '@/models/Captain';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { email, password } = body;
    
    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Please provide email and password' }, { status: 400 });
    }
    
    const captain = await Captain.findOne({ email });
    
    if (!captain) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }
    
    const isMatch = await captain.comparePassword(password);
    
    if (!isMatch) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }
    
    const token = jwt.sign(
      { id: captain._id, name: captain.name, email: captain.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    return NextResponse.json({ 
      success: true, 
      data: {
        token,
        captain: {
          id: captain._id,
          name: captain.name,
          email: captain.email
        }
      }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
