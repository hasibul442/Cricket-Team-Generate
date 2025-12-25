import connectDB from '@/lib/mongodb';
import Team from '@/models/Team';
import { NextResponse } from 'next/server';

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const body = await request.json();
    const team = await Team.findByIdAndUpdate(params.id, body, { new: true, runValidators: true })
      .populate('captain1 captain2')
      .populate('team1.players team2.players');
    
    if (!team) {
      return NextResponse.json({ success: false, error: 'Team not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: team });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function GET(request, { params }) {
  try {
    await connectDB();
    const team = await Team.findById(params.id)
      .populate('captain1 captain2')
      .populate('team1.players team2.players');
    
    if (!team) {
      return NextResponse.json({ success: false, error: 'Team not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: team });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
