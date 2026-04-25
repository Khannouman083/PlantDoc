import { AnalyzePlant } from '@/components/analyze-plant';

export default function ScanPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
       <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Scan Your Plant
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-muted-foreground">
          Upload a clear photo of your plant’s leaf or take a live photo using your camera.
        </p>
      </div>
      <AnalyzePlant />
    </div>
  );
}
