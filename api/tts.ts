const MAX_QUERY_LEN = 200;

/**
 * Vercel serverless proxy serving cached Japanese MP3 pronunciation audio via Web Standard Fetch API.
 */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const raw = (url.searchParams.get('q') ?? '').trim();
  if (!raw || raw.length > MAX_QUERY_LEN) {
    return new Response(JSON.stringify({ error: 'Invalid query length' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const upstream = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ja&q=${encodeURIComponent(raw)}`;
  try {
    const res = await fetch(upstream, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    if (!res.ok) {
      return new Response(JSON.stringify({ error: 'Upstream TTS unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    const audio = await res.arrayBuffer();
    return new Response(audio, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable, s-maxage=31536000'
      }
    });
  } catch {
    return new Response(JSON.stringify({ error: 'TTS fetch failed' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
