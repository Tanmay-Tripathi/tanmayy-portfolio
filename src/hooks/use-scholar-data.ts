import { useState, useEffect } from 'react';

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
  error?: string;
}

export function useScholarData() {
  const [data, setData] = useState<ScholarData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/scholar', {
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const scholarData: ScholarData = await response.json();
      setData(scholarData);
      
      if (scholarData.error) {
        setError(scholarData.error);
      }
    } catch (err) {
      console.error('Error fetching scholar data:', err);
      setError('Failed to load research data');
      
      // Set fallback data
      setData({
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
        error: 'Using offline data'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refresh = () => {
    fetchData();
  };

  return { data, loading, error, refresh };
}