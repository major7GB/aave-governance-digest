// API route: /api/search
// 使用 Brave Search API 搜尋 Aave 治理提案

export default async function handler(req, res) {
  // 允許 GET request
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { query = 'site:governance.aave.com 2025', count = 10 } = req.query;

  // 從環境變數取得 API Key
  const BRAVE_API_KEY = process.env.BRAVE_API_KEY;

  if (!BRAVE_API_KEY) {
    return res.status(500).json({ error: 'BRAVE_API_KEY not configured' });
  }

  try {
    const response = await fetch(
      `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=${count}`,
      {
        headers: {
          'Accept': 'application/json',
          'X-Subscription-Token': BRAVE_API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Brave API error: ${response.status}`);
    }

    const data = await response.json();

    // 格式化結果
    const results = data.web?.results?.map(item => ({
      title: item.title?.replace(/<[^>]*>/g, '') || '',
      description: item.description?.replace(/<[^>]*>/g, '') || '',
      url: item.url || '',
      published: item.date || null,
    })) || [];

    return res.status(200).json({ results });

  } catch (error) {
    console.error('Search error:', error);
    return res.status(500).json({ error: error.message });
  }
}
