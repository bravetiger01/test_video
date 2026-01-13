import { NextRequest, NextResponse } from 'next/server';

const VIDEO_URL = 'http://80.225.231.132:5620/videos/1390942-uhd_4096_2160_24fps.mp4';

export async function GET(request: NextRequest) {
  try {
    const range = request.headers.get('range');
    
    // Build headers for upstream request
    const headers: HeadersInit = {};
    if (range) {
      headers['Range'] = range;
    }

    const response = await fetch(VIDEO_URL, { headers });

    if (!response.ok && response.status !== 206) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    // Forward the response with appropriate headers
    const responseHeaders: HeadersInit = {
      'Content-Type': response.headers.get('Content-Type') || 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
    };

    const contentLength = response.headers.get('Content-Length');
    if (contentLength) {
      responseHeaders['Content-Length'] = contentLength;
    }

    const contentRange = response.headers.get('Content-Range');
    if (contentRange) {
      responseHeaders['Content-Range'] = contentRange;
    }

    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch video' }, { status: 500 });
  }
}
