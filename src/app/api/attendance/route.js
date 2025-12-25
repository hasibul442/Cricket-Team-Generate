import connectDB from '@/lib/mongodb';
import Attendance from '@/models/Attendance';
import Player from '@/models/Player';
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
    
    const attendance = await Attendance.findOne({
      date: { $gte: startOfDay, $lte: endOfDay }
    }).populate('players');
    
    return NextResponse.json({ success: true, data: attendance || { players: [], totalPlayers: 0 } });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { date, playerIds } = body;
    
    const attendanceDate = date ? new Date(date) : new Date();
    attendanceDate.setHours(0, 0, 0, 0);
    
    // Check if attendance already exists for this date
    const existingAttendance = await Attendance.findOne({
      date: {
        $gte: attendanceDate,
        $lt: new Date(attendanceDate.getTime() + 24 * 60 * 60 * 1000)
      }
    });
    
    if (existingAttendance) {
      existingAttendance.players = playerIds;
      existingAttendance.totalPlayers = playerIds.length;
      await existingAttendance.save();
      await existingAttendance.populate('players');
      return NextResponse.json({ success: true, data: existingAttendance });
    }
    
    const attendance = await Attendance.create({
      date: attendanceDate,
      players: playerIds,
      totalPlayers: playerIds.length
    });
    
    await attendance.populate('players');
    return NextResponse.json({ success: true, data: attendance }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
