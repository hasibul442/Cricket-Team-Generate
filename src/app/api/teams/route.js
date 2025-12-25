import connectDB from '@/lib/mongodb';
import Team from '@/models/Team';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];
    
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const teams = await Team.find({
      date: { $gte: startOfDay, $lte: endOfDay }
    })
    .populate('captain1 captain2')
    .populate('team1.players team2.players');
    
    return NextResponse.json({ success: true, data: teams });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const team = await Team.create(body);
    await team.populate('captain1 captain2 team1.players team2.players');
    return NextResponse.json({ success: true, data: team }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
