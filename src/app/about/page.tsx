
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bot, Linkedin, Mail, Target, User } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import Link from 'next/link';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  const teamMembers = [
    {
      name: 'Nouman Khan',
      role: 'Founder',
      email: 'khannouman083@gmail.com',
      linkedin: 'https://www.linkedin.com/in/nouman-khan-4568b2262/',
    },
    {
      name: 'Tariq Jamil',
      role: 'Co-founder',
      email: 'tariqjamel98@gmail.com',
      linkedin: 'https://www.linkedin.com/in/tariqjamel98/',
    },
  ];

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 lg:py-40">
        {aboutImage && (
          <Image
            src={aboutImage.imageUrl}
            alt={aboutImage.description}
            fill
            className="object-cover object-center"
            data-ai-hint={aboutImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl">
              About PlantDoc
            </h1>
            <p className="mt-4 text-lg text-gray-200 md:text-xl">
              PlantDoc uses artificial intelligence to identify plant diseases and provide farmers, gardeners, and
              students with quick insights.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-8 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter">Our Mission & Vision</h2>
            <div className="space-y-8 text-left">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Mission</h3>
                  <p className="text-muted-foreground">
                    Our mission is to empower every gardener, farmer, and plant enthusiast with the knowledge and tools
                    to keep their plants healthy. We strive to make plant care simple and accessible by providing
                    instant, accurate disease diagnosis and actionable advice, fostering a world where anyone can grow
                    with confidence and success.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Vision</h3>
                  <p className="text-muted-foreground">
                    We envision a future where technology and nature work in harmony to create a more sustainable and
                    green world. Our goal is to be at the forefront of this movement, creating a global community of
                    informed growers who can protect their plants from disease, improve crop yields, and contribute to
                    a healthier ecosystem for all.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-secondary/30 py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter">Meet the Team</h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">The passionate individuals behind PlantDoc.</p>
          </div>
          <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-2xl">
            {teamMembers.map(member => (
              <Card key={member.name} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="h-12 w-12" />
                  </div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardHeader>
                <CardFooter className="flex justify-center gap-4 pt-4">
                  <Link
                    href={`mailto:${member.email}`}
                    className="text-muted-foreground hover:text-primary"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="h-6 w-6" />
                  </Link>
                  <Link
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary"
                    aria-label={`${member.name}'s LinkedIn`}
                  >
                    <Linkedin className="h-6 w-6" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
