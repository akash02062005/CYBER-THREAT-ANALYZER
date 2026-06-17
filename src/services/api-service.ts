const APP_ID = import.meta.env.VITE_APP_ID || 'app-7ve5lq7359tu';

export interface NewsArticle {
  uuid: string;
  title: string;
  description: string;
  url: string;
  image_url: string;
  published_at: string;
  source: string;
  categories: string[];
}

export interface NewsResponse {
  meta: {
    found: number;
    returned: number;
    limit: number;
    page: number;
  };
  data: NewsArticle[];
}

export async function fetchSecurityNews(limit = 10): Promise<NewsResponse> {
  const response = await fetch(
    `https://api-integrations.appmedo.com/${APP_ID}/api-AalZ7GMdogGL/v1/news/all?search=cybersecurity+OR+hacking+OR+security+breach+OR+malware+OR+ransomware&categories=tech&language=en&limit=${limit}&sort=published_at`,
    {
      headers: {
        'Accept': 'application/json'
      }
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch security news');
  }

  return response.json();
}

export async function searchThreatIntelligence(query: string): Promise<ReadableStream> {
  const response = await fetch(
    'https://api-integrations.appmedo.com/app-7ve5lq7359tu/api-DLEOVEz2yxwa/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-App-Id': APP_ID
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Search for cybersecurity threat intelligence about: ${query}. Provide detailed information including threat description, indicators of compromise, mitigation strategies, and recent incidents. Include source URLs.`
              }
            ]
          }
        ]
      })
    }
  );

  if (!response.ok) {
    throw new Error('Failed to search threat intelligence');
  }

  return response.body!;
}

export async function askSecurityAdvisor(
  question: string,
  conversationHistory: Array<{ role: 'user' | 'model'; text: string }> = []
): Promise<ReadableStream> {
  const contents = conversationHistory.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  contents.push({
    role: 'user',
    parts: [{ text: question }]
  });

  const response = await fetch(
    'https://api-integrations.appmedo.com/app-7ve5lq7359tu/api-W9z37g6MXg8L/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-App-Id': APP_ID
      },
      body: JSON.stringify({
        contents
      })
    }
  );

  if (!response.ok) {
    throw new Error('Failed to get response from security advisor');
  }

  return response.body!;
}
