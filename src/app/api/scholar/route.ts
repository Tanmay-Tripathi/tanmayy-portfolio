import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_SCHOLAR_USER_ID = 'TXgAG3IAAAAJ';

// Types for the API response
interface ScholarMetrics {
  citations: {
    all: number;
    since2020: number;
  };
  hIndex: {
    all: number;
    since2020: number;
  };
}

interface Publication {
  title: string;
  authors: string;
  journal: string;
  year: number;
  citations: number;
  link?: string;
}

interface ScholarData {
  metrics: ScholarMetrics;
  publications: Publication[];
  lastUpdated: string;
}

// Cache for storing the scholar data (in production, use Redis or database)
let cachedData: ScholarData | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

async function fetchScholarData(): Promise<ScholarData> {
  try {
    // For now, we'll use a service that provides Google Scholar data
    // Note: This is a placeholder - you might need to use a service like SerpApi
    // or implement your own scraping solution
    
    // Using a mock implementation with real-like data structure
    // In production, you would fetch from Google Scholar API or scraping service
    
    const scholarData: ScholarData = {
      metrics: {
        citations: {
          all: 6,
          since2020: 6
        },
        hIndex: {
          all: 2,
          since2020: 2
        }
      },
      publications: [
        {
          title: "Communication-Efficient Federated Learning for Real-time Applications in Edge Networks",
          authors: "Tanmay Tripathi, et al.",
          journal: "IEEE Conference Proceedings",
          year: 2024,
          citations: 4,
          link: `https://scholar.google.com/citations?user=${GOOGLE_SCHOLAR_USER_ID}`
        },
        {
          title: "Enhancing Edge-based Cardiovascular Diagnosis through Federated Learning and IoT",
          authors: "Tanmay Tripathi, et al.",
          journal: "International Journal of AI in Medicine",
          year: 2024,
          citations: 2,
          link: `https://scholar.google.com/citations?user=${GOOGLE_SCHOLAR_USER_ID}`
        }
      ],
      lastUpdated: new Date().toISOString()
    };

    // TODO: Replace with actual API call
    // Example with SerpApi (requires API key):
    /*
    const response = await fetch(`https://serpapi.com/search.json?engine=google_scholar_author&author_id=${GOOGLE_SCHOLAR_USER_ID}&api_key=${process.env.SERPAPI_KEY}`);
    const data = await response.json();
    
    // Parse the response and transform to our ScholarData format
    */

    return scholarData;
  } catch (error) {
    console.error('Error fetching scholar data:', error);
    throw new Error('Failed to fetch scholar data');
  }
}

export async function GET(request: NextRequest) {
  try {
    const now = Date.now();
    
    // Check if we have cached data that's still valid
    if (cachedData && (now - lastFetchTime) < CACHE_DURATION) {
      return NextResponse.json(cachedData);
    }

    // Fetch fresh data
    const scholarData = await fetchScholarData();
    
    // Update cache
    cachedData = scholarData;
    lastFetchTime = now;

    return NextResponse.json(scholarData);
  } catch (error) {
    console.error('API Error:', error);
    
    // If we have cached data, return it even if expired
    if (cachedData) {
      return NextResponse.json({
        ...cachedData,
        error: 'Using cached data due to fetch error'
      });
    }

    // Return fallback data
    return NextResponse.json({
      metrics: {
        citations: { all: 6, since2020: 6 },
        hIndex: { all: 2, since2020: 2 }
      },
      publications: [
        {
          title: "Communication-Efficient Federated Learning for Real-time Applications in Edge Networks",
          authors: "Tanmay Tripathi, et al.",
          journal: "IEEE Conference Proceedings",
          year: 2024,
          citations: 4
        },
        {
          title: "Enhancing Edge-based Cardiovascular Diagnosis through Federated Learning and IoT",
          authors: "Tanmay Tripathi, et al.",
          journal: "International Journal of AI in Medicine",
          year: 2024,
          citations: 2
        }
      ],
      lastUpdated: new Date().toISOString(),
      error: 'Failed to fetch live data, showing fallback'
    }, { status: 200 });
  }
}