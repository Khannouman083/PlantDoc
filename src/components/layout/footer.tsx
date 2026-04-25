'use client';

import Link from "next/link";
import { Icons } from "../icons";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const quickLinks = [
    { title: 'About', href: '/about' },
    { title: 'Scan Plant', href: '/scan' },
    { title: 'Knowledge', href: '/diseases' },
    { title: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
      { title: 'Facebook', href: 'https://www.facebook.com/khannomii083/', icon: <Facebook className="h-5 w-5" /> },
      { title: 'Instagram', href: 'https://www.instagram.com/khannomii083/', icon: <Instagram className="h-5 w-5" /> },
      { title: 'LinkedIn', href: 'https://www.linkedin.com/in/nouman-khan-4568b2262/', icon: <Linkedin className="h-5 w-5" /> },
  ]

  return (
    <footer className="w-full border-t border-primary/20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Column 1: Site Info & Social */}
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <Icons.logo className="h-8 w-8" />
              <span className="font-headline text-xl font-bold">PlantDoc</span>
            </Link>
            <p className="mt-2 text-sm text-primary-foreground/80">
              Detect plant diseases instantly using AI. Your digital botanist for healthy plants.
            </p>
             <div className="mt-4 flex space-x-4">
                {socialLinks.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground">
                        {link.icon}
                        <span className="sr-only">{link.title}</span>
                    </a>
                ))}
            </div>
          </div>
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
           {/* Column 3: Contact Info */}
           <div>
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <ul className="mt-2 space-y-2 text-sm text-primary-foreground/80">
                <li className="flex items-center gap-2">
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <a href="mailto:khannouman083@gmail.com" className="hover:text-primary-foreground">khannouman083@gmail.com</a>
                    </span>
                </li>
                 <li className="flex items-center gap-2">
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <a href="tel:+923149469046" className="hover:text-primary-foreground">+923149469046</a>
                    </span>
                </li>
                <li className="mt-4">
                    <p className="font-semibold">Working Hours:</p>
                    <p>Mon - Fri: 9:00 AM - 5:00 PM</p>
                </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-primary/20 pt-6 text-center text-sm text-primary-foreground/80">
          &copy; {year || ''} PlantDoc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
