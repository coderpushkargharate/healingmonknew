import { NextRequest, NextResponse } from 'next/server';

const reportsStore = new Map<string, any>();

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const reportId = params.id;

    const report = reportsStore.get(reportId);

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; }
          h1 { color: #9333ea; }
          h2 { color: #7e22ce; margin-top: 20px; }
          ul { line-height: 1.8; }
          .footer { margin-top: 40px; border-top: 1px solid #ddd; padding-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        ${report.content}
        <div class="footer">
          <p>This is an automatically generated report by HealingMonk AI</p>
          <p>Report ID: ${report.id}</p>
          <p>Generated: ${new Date(report.createdAt).toLocaleString()}</p>
        </div>
      </body>
      </html>
    `;

    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `attachment; filename="HealingMonk-Report-${reportId}.html"`,
      },
    });
  } catch (error) {
    console.error('Error downloading report:', error);
    return NextResponse.json({ error: 'Failed to download report' }, { status: 500 });
  }
}
