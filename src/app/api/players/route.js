import connectDB from '@/lib/mongodb';
import Player from '@/models/Player';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    const players = await Player.find({ isActive: true }).sort({ weight: -1 });
    return NextResponse.json({ success: true, data: players });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const player = await Player.create(body);
    return NextResponse.json({ success: true, data: player }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
