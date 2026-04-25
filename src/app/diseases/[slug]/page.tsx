import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { diseases } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Leaf, ShieldCheck, Siren, Stethoscope } from 'lucide-react';

export default function DiseaseDetailPage({ params }: { params: { slug: string } }) {
  const disease = diseases.find((d) => d.slug === params.slug);

  if (!disease) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === disease.imageId);

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{disease.name}</h1>
          <p className="mt-2 text-lg italic text-muted-foreground">{disease.scientificName}</p>
          <p className="mt-4 text-xl text-foreground/80">{disease.description}</p>
        </header>

        {image && (
          <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
            <Image
              src={image.imageUrl}
              alt={disease.name}
              width={1200}
              height={800}
              className="w-full object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline"><Stethoscope /> Symptoms</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc space-y-2 pl-5">
                        {disease.symptoms.map((symptom, i) => <li key={i}>{symptom}</li>)}
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline"><Siren /> Causes</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc space-y-2 pl-5">
                        {disease.causes.map((cause, i) => <li key={i}>{cause}</li>)}
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline"><ShieldCheck /> Prevention</CardTitle>
                </CardHeader>
                <CardContent>
                     <ul className="list-disc space-y-2 pl-5">
                        {disease.prevention.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline"><Leaf /> Treatments</CardTitle>
                </CardHeader>
                <CardContent>
                     <ul className="list-disc space-y-2 pl-5">
                        {disease.treatments.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return diseases.map((disease) => ({
    slug: disease.slug,
  }));
}
