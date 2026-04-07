import { NextRequest, NextResponse } from 'next/server';

const reportsStore = new Map<string, any>();

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const userReports = Array.from(reportsStore.values()).filter(
      (report) => report.userId === userId
    );

    return NextResponse.json(userReports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}
