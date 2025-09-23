"use client";

import { RefreshCw, ExternalLink, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useScholarData } from '@/hooks/use-scholar-data';

interface ResearchProfileProps {
  googleScholarUrl: string;
}

export function ResearchProfile({ googleScholarUrl }: ResearchProfileProps) {
  const { data, loading, error, refresh } = useScholarData();

  if (loading && !data) {
    return (
      <Card className="!bg-card/60 backdrop-blur-sm">
        <CardHeader className="p-3 sm:p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-64" />
            </div>
            <Skeleton className="h-9 w-32" />
          </div>
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Skeleton className="h-4 w-16" />
              <div className="grid grid-cols-2 gap-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-24" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="!bg-card/60 backdrop-blur-sm">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Failed to load research data</p>
          <Button variant="outline" size="sm" onClick={refresh} className="mt-3">
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="!bg-card/60 backdrop-blur-sm">
      <CardHeader className="p-3 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <CardTitle className="font-headline text-base sm:text-lg">Research Contributions</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Academic publications and research impact metrics.
              {data.lastUpdated && (
                <span className="block mt-1 text-xs">
                  Last updated: {new Date(data.lastUpdated).toLocaleDateString()}
                </span>
              )}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={refresh} disabled={loading}>
              <RefreshCw className={`mr-2 h-3 w-3 sm:h-4 sm:w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" asChild className="w-full sm:w-auto">
              <a href={googleScholarUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-3 w-3 sm:h-4 sm:w-4" /> 
                Google Scholar
              </a>
            </Button>
          </div>
        </div>
        {error && (
          <div className="mt-2 p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-xs text-yellow-600 dark:text-yellow-400">
            {error}
          </div>
        )}
      </CardHeader>
      
      <CardContent className="p-3 sm:p-6 pt-0 space-y-4 sm:space-y-6">
        {/* Research Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Citations</h4>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="text-lg font-bold text-primary">{data.metrics.citations.all}</div>
                <div className="text-xs text-muted-foreground">All</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="text-lg font-bold text-primary">{data.metrics.citations.since2020}</div>
                <div className="text-xs text-muted-foreground">Since 2020</div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Research Impact</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">h-index:</span>
                <span className="font-semibold">{data.metrics.hIndex.all}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Publications */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Recent Publications</h4>
          <div className="space-y-3">
            {data.publications.map((pub, index) => (
              <div key={index} className="border border-border/40 rounded-lg p-3 sm:p-4 bg-background/50">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h5 className="font-medium text-sm leading-tight">{pub.title}</h5>
                  <div className="flex gap-1 flex-shrink-0">
                    <Badge variant="secondary" className="text-xs">
                      <Calendar className="w-3 h-3 mr-1" />
                      {pub.year}
                    </Badge>
                    {pub.citations > 0 && (
                      <Badge variant="outline" className="text-xs">
                        <Users className="w-3 h-3 mr-1" />
                        {pub.citations} citations
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{pub.authors}</p>
                <p className="text-xs text-muted-foreground italic">{pub.journal}</p>
                {pub.link && (
                  <a 
                    href={pub.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs text-primary hover:underline mt-2"
                  >
                    View Publication <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}