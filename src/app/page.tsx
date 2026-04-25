
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Leaf, Search, TestTube2, Upload } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ProtectedLink } from '@/components/auth/protected-link';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/808510/pexels-photo-808510.jpeg"
          alt="A person holding a small plant in their hands"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl">
              Snap, Detect, Heal
              <span className="mt-2 block font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
                Your plant’s health companion.
              </span>
            </h1>
            <p className="max-w-2xl text-base text-gray-200 md:text-lg">
              Effortlessly identify plant diseases with a single photo. Our advanced AI provides instant diagnostics and expert treatment advice.
            </p>
            <ProtectedLink href="/scan">
              <Button size="lg">
                Scan Your Plant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </ProtectedLink>
          </div>
        </div>
      </section>

      <section className="w-full bg-background py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-3 text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">How It Works</h2>
            </div>
            <div className="flex flex-col justify-center space-y-4 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Upload className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold">1. Upload Image</h3>
              <p className="text-muted-foreground">Upload or capture an image of the plant leaf you want to analyze.</p>
            </div>
            <div className="flex flex-col justify-center space-y-4 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Search className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold">2. AI Analyzes</h3>
              <p className="text-muted-foreground">Our AI model will analyze the image to detect any signs of disease.</p>
            </div>
            <div className="flex flex-col justify-center space-y-4 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <TestTube2 className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold">3. View Report</h3>
              <p className="text-muted-foreground">Get a detailed report with the disease identification and treatment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-secondary/30 py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
           <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-3 lg:gap-12">
             <div className="lg:col-span-3 text-center mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Powerful Features for Healthy Plants
                </h2>
             </div>
              <Card className="text-center h-full">
                <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <TestTube2 className="h-10 w-10" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="mb-2">Instant AI Detection</CardTitle>
                    <p className="text-muted-foreground">Get accurate and fast disease identification from a single image.</p>
                </CardContent>
              </Card>
               <Card className="text-center h-full">
                <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Search className="h-10 w-10" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="mb-2">Comprehensive Guides</CardTitle>
                    <p className="text-muted-foreground">Access detailed information on symptoms, causes, and treatments.</p>
                </CardContent>
              </Card>
              <Card className="text-center h-full">
                <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Leaf className="h-10 w-10" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="mb-2">Personalized Advice</CardTitle>
                    <p className="text-muted-foreground">Receive actionable prevention and treatment recommendations.</p>
                </CardContent>
              </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-8">Testimonials</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-muted-foreground">"PlantDoc saved my crops! The AI detection is incredibly accurate and helped me identify the issue before it spread."</p>
                        <p className="mt-4 font-bold">- Alex, Farmer</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="pt-6">
                        <p className="text-muted-foreground">"As a home gardener, this tool is a lifesaver. It's so easy to use and gives me peace of mind."</p>
                        <p className="mt-4 font-bold">- Sarah, Home Gardener</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="pt-6">
                        <p className="text-muted-foreground">"A fantastic educational resource for my botany students. We use it to learn about different plant diseases."</p>
                        <p className="mt-4 font-bold">- Dr. Evans, Professor</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>
    </div>
  );
}
