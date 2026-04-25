import { ContactForm } from '@/components/contact-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  const contactImage = PlaceHolderImages.find(img => img.id === 'contact-us');

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 lg:py-40">
         {contactImage && (
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            fill
            className="object-cover object-center"
            data-ai-hint={contactImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl">
              Get In Touch
            </h1>
            <p className="mt-4 text-lg text-gray-200 md:text-xl">
              Have a question, suggestion, or collaboration idea? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <ContactForm />
          </div>
          <div className="space-y-8 rounded-lg bg-card p-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-muted-foreground">Contact us via email for any inquiries.</p>
                  <a href="mailto:khannouman083@gmail.com" className="text-primary hover:underline">
                    khannouman083@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-muted-foreground">Our support team is available during business hours.</p>
                  <a href="tel:+923149469046" className="text-primary hover:underline">
                    +923149469046
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <MessageSquare className="h-5 w-5" />
                </div>
                 <div>
                  <h4 className="font-semibold">Social Media</h4>
                  <p className="text-muted-foreground">Follow us for updates and tips.</p>
                  <div className="flex flex-wrap gap-2">
                    <a href="https://www.linkedin.com/in/nouman-khan-4568b2262/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>
                    <span>/</span>
                    <a href="https://www.facebook.com/khannomii083/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Facebook</a>
                     <span>/</span>
                    <a href="https://www.instagram.com/khannomii083/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Instagram</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
