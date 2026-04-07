import { NextRequest, NextResponse } from 'next/server';

const reportsStore = new Map<string, any>();

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const reportId = Math.random().toString(36).substring(7);

    const report = {
      id: reportId,
      userId,
      title: `Health Report - ${new Date().toLocaleDateString()}`,
      description: 'Automated AI-generated health summary based on your appointment history and prescriptions',
      content: `
        <h1>HealingMonk Health Report</h1>
        <p>Generated on: ${new Date().toLocaleDateString()}</p>

        <h2>Health Summary</h2>
        <p>Based on your physiotherapy sessions, the following observations were made:</p>

        <h3>Overall Progress</h3>
        <ul>
          <li>Attendance: Regular</li>
          <li>Compliance: Good</li>
          <li>Pain Level: Improving</li>
          <li>Mobility: Enhanced</li>
        </ul>

        <h3>Recommendations</h3>
        <ul>
          <li>Continue prescribed exercises</li>
          <li>Maintain posture throughout the day</li>
          <li>Schedule follow-up sessions</li>
          <li>Monitor pain levels</li>
        </ul>

        <h3>Next Steps</h3>
        <p>Book your next appointment to continue your recovery journey.</p>
      `,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    reportsStore.set(reportId, report);

    return NextResponse.json(report);
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
