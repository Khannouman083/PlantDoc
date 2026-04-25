'use client';

import { ScanHistoryList } from '@/components/scan/scan-history-list';
import { useUser } from '@/firebase/auth/use-user';
import { scanHistory } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ScanHistoryPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);


  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Scan History</h1>
        <p className="mt-2 text-lg text-muted-foreground">A log of all your past plant analyses.</p>
      </header>
      <ScanHistoryList history={[]} />
    </div>
  );
}
