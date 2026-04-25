'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { diseases } from '@/lib/data';
import type { Scan } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';

interface ScanHistoryListProps {
  history: Scan[];
}

export function ScanHistoryList({ history }: ScanHistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/30 py-24 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">No Scans Yet</h2>
        <p className="text-muted-foreground">Upload a plant image on the Scan page to start your first analysis.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map(scan => {
        const disease = diseases.find(d => d.id === scan.diseaseId);
        return (
          <Link key={scan.id} href={`/analysis/${scan.id}`}>
            <Card className="transition-all hover:bg-card/95 hover:shadow-md">
              <CardHeader className="grid grid-cols-[auto_1fr_auto] items-center gap-4 space-y-0 p-4">
                <Image
                  src={scan.imageUrl}
                  alt={`Scan from ${scan.date}`}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-md object-cover"
                  data-ai-hint={scan.imageHint}
                />
                <div className="space-y-1">
                  <CardTitle>{disease ? disease.name : 'Unknown Plant'}</CardTitle>
                  <CardDescription>
                    Scanned {formatDistanceToNow(new Date(scan.date), { addSuffix: true })}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
