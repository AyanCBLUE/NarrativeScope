import fetchNews from '@/lib/news/fetchNews'

export async function POST(request) {
  try {
    const { topic } = await request.json()
    if (!topic) {
      return Response.json({ error: 'Topic required' }, { status: 400 })
    }
    const results = await fetchNews(topic)
    if (results.length === 0) {
      return Response.json({ error: 'No articles found' }, { status: 404 })
    }
    return Response.json({ topic, results })

  } catch (error) {
    console.error('ROUTE ERROR:', error.message)  // ← ye add karo
    return Response.json({ error: error.message }, { status: 500 })  // ← message bhi bhejo
  }
}