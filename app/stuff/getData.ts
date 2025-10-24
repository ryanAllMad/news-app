const apiKey = import.meta.env.VITE_API_KEY

export interface Article {
  source: {
    id: string;
    name: string;
  };
  author: string;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  content: string;
}

interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}

export async function getData(): Promise<NewsApiResponse | undefined> {
  const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;
  try {
    const response = await fetch(url, {
        method: 'GET'
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error('An unknown error occurred');
    }
    return undefined;
  }
}