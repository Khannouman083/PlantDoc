'use client';

import {
  generateDiseaseDetails,
  type DiseaseDetailsOutput,
} from '@/ai/flows/generate-disease-details';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertTriangle,
  CheckCircle,
  Info,
  Leaf,
  ScanLine,
  ShieldCheck,
  Siren,
  Stethoscope,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type ScanResult = {
  photo: string;
  identification: {
    isPlant: boolean;
    commonName: string;
    latinName: string;
  };
  diagnosis: {
    isHealthy: boolean;
    disease: string;
  };
};

function PageSkeleton() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Plant Health Report</h1>
        <p className="mt-2 text-lg text-muted-foreground">Here’s what we found from your uploaded image.</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Analyzed Image</CardTitle>
            </CardHeader>
            <CardContent>
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="mx-auto mt-2 h-4 w-1/2" />
            </CardContent>
          </Card>
        </aside>
        <main className="space-y-8 lg:col-span-2">
          <DiseaseDetailsSkeleton />
        </main>
      </div>
    </div>
  );
}

function DiseaseDetailsSkeleton() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <Skeleton className="h-8 w-48" />
              <Skeleton className="mt-2 h-4 w-32" />
            </div>
            <Skeleton className="h-6 w-20" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-5 w-full" />
        </CardContent>
      </Card>
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [diseaseDetails, setDiseaseDetails] = useState<DiseaseDetailsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    setFormattedDate(new Date().toLocaleString());

    const storedResult = sessionStorage.getItem('analysisResult');
    if (storedResult) {
      const result: ScanResult = JSON.parse(storedResult);
      setScanResult(result);
      
      if (result.diagnosis.isHealthy || !result.diagnosis.disease) {
        setIsLoading(false);
      } else {
        generateDiseaseDetails({
          diseaseName: result.diagnosis.disease,
          plantName: result.identification.commonName,
        })
          .then(details => {
            setDiseaseDetails(details);
          })
          .catch(err => {
            console.error('Failed to generate disease details:', err);
            setError(`Could not retrieve details for "${result.diagnosis.disease}".`);
          })
          .finally(() => {
            setIsLoading(false);
          });
      }
    } else {
      setError('Could not load analysis details. Please perform a new scan.');
      setIsLoading(false);
    }
  }, []);

  if (!mounted || isLoading) {
    return <PageSkeleton />;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <div className="mt-4 text-center">
          <Link href="/scan">
            <Button variant="default">
              <ScanLine className="mr-2 h-4 w-4" />
              Go to Scan Page
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!scanResult) {
    return null;
  }

  if (scanResult.diagnosis.isHealthy) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-5xl text-center">
          <header className="mb-8 flex flex-col items-center justify-center gap-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Plant is Healthy!</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Our AI analysis did not detect any diseases on your {scanResult.identification.commonName}.
            </p>
            <Link href="/scan">
              <Button variant="outline">
                <ScanLine className="mr-2 h-4 w-4" />
                Scan Another Plant
              </Button>
            </Link>
          </header>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Plant Health Report</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Here’s what we found for your {scanResult.identification.commonName}.
        </p>
        <div className="mt-4">
          <Link href="/scan">
            <Button variant="outline">
              <ScanLine className="mr-2 h-4 w-4" />
              Scan Another Plant
            </Button>
          </Link>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Analyzed Image</CardTitle>
            </CardHeader>
            <CardContent>
              {scanResult.photo && (
                <Image
                  src={scanResult.photo}
                  alt="Uploaded plant for analysis"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover shadow-md"
                />
              )}
              {formattedDate && (
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  Scanned on: {formattedDate}
                </p>
              )}
            </CardContent>
          </Card>
        </aside>

        <main className="space-y-8 lg:col-span-2">
          {!diseaseDetails ? (
            <DiseaseDetailsSkeleton />
          ) : (
            <>
              <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="font-headline text-2xl">
                        {scanResult.diagnosis.disease}
                      </CardTitle>
                      <p className="italic text-muted-foreground">{diseaseDetails.scientificName}</p>
                    </div>
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4" />
                      Infected
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">This result is AI-Generated and AI can sometimes make mistakes. Kindly double check it before taking any action.</p>
                </CardContent>
              </Card>

              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-lg font-semibold">
                    <Info className="mr-2 h-5 w-5 text-primary" />
                    Description
                  </AccordionTrigger>
                  <AccordionContent className="pl-2 text-base text-foreground/80">
                    {diseaseDetails.description}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-lg font-semibold">
                    <Siren className="mr-2 h-5 w-5 text-primary" />
                    Causes
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-6 text-base text-foreground/80">
                      {diseaseDetails.causes.map((cause, i) => (
                        <li key={i}>{cause}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-lg font-semibold">
                    <Stethoscope className="mr-2 h-5 w-5 text-primary" />
                    Symptoms
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-6 text-base text-foreground/80">
                      {diseaseDetails.symptoms.map((symptom, i) => (
                        <li key={i}>{symptom}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-lg font-semibold">
                    <ShieldCheck className="mr-2 h-5 w-5 text-primary" />
                    Prevention
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-6 text-base text-foreground/80">
                      {diseaseDetails.prevention.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-lg font-semibold">
                    <Leaf className="mr-2 h-5 w-5 text-primary" />
                    Treatment
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-6 text-base text-foreground/80">
                      {diseaseDetails.treatments.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
