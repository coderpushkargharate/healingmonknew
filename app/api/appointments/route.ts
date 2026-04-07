import { NextRequest, NextResponse } from 'next/server';

const appointmentsStore = new Map<string, any>();

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const userAppointments = Array.from(appointmentsStore.values()).filter(
      (apt) => apt.patientId === userId
    );

    return NextResponse.json(userAppointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      patientId,
      doctorName,
      specialization,
      appointmentDate,
      appointmentTime,
      symptoms,
    } = body;

    if (!patientId || !appointmentDate || !appointmentTime) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const appointmentId = crypto.getRandomValues(new Uint8Array(16)).toString();

    const appointment = {
      id: appointmentId,
      patientId,
      doctorName,
      specialization,
      appointmentDate,
      appointmentTime,
      symptoms,
      status: 'pending',
      prescription: null,
      notes: null,
      createdAt: new Date(),
    };

    appointmentsStore.set(appointmentId, appointment);

    return NextResponse.json(appointment);
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json({ error: 'Failed to create appointment' }, { status: 500 });
  }
}
