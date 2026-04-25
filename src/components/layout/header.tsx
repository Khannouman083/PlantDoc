'use client';

import Link from 'next/link';
import { MainNav } from './main-nav';
import { Icons } from '../icons';
import { Button } from '../ui/button';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Separator } from '../ui/separator';
import { useState } from 'react';

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  const navItems = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '/about' },
    { title: 'Scan Plant', href: '/scan' },
    { title: 'Knowledge', href: '/diseases' },
    { title: 'Contact', href: '/contact' },
  ];

  const handleLinkClick = () => {
    setIsSheetOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-primary text-primary-foreground">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Icons.logo className="h-8 w-8" />
          <span className="inline-block font-headline text-xl font-bold">PlantDoc</span>
        </Link>

        <div className="hidden flex-1 items-center justify-end space-x-4 md:flex">
          <MainNav items={navItems} />
        </div>

        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <SheetTitle className="sr-only">Main Menu</SheetTitle>
              <div className="mb-4">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Icons.logo className="h-6 w-6 text-primary" />
                  <span className="font-headline">PlantDoc</span>
                </Link>
              </div>
              <nav className="grid flex-1 gap-4 text-lg font-medium">
                {navItems.map((item) => {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground"
                      onClick={handleLinkClick}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
