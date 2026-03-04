export async function GET() {
  // For now, return a message about needing YouTube API setup
  // Once you set up the API key and channel ID, uncomment the code below
  
  return Response.json({
    message: 'YouTube videos feature requires API configuration',
    steps: [
      '1. Get YouTube API key from Google Cloud Console',
      '2. Add to .env.local as NEXT_PUBLIC_YOUTUBE_API_KEY',
      '3. Get your actual channel ID from your channel',
      '4. Add to .env.local as NEXT_PUBLIC_YOUTUBE_CHANNEL_ID'
    ]
  });
  
  /* 
  // Uncomment this after setting up the API key and channel ID
  const YOUTUBE_API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  const CHANNEL_ID = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
  
  if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
    return Response.json(
      { error: 'YouTube API key or Channel ID not configured' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?key=${YOUTUBE_API_KEY}&channelId=${CHANNEL_ID}&part=snippet&order=date&maxResults=12&type=video`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch videos');
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error('YouTube API error:', error);
    return Response.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    );
  }
  */
}
