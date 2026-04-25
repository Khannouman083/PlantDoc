'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ProtectedLink } from '../auth/protected-link';

interface MainNavProps {
  items?: {
    title: string;
    href: string;
    disabled?: boolean;
    protected?: boolean;
  }[];
}

export function MainNav({ items }: MainNavProps) {
  const pathname = usePathname();

  return (
      <>
        {items?.length ? (
            <nav className="hidden md:flex gap-6">
            {items?.map(
                (item, index) => {
                  const LinkComponent = item.protected ? ProtectedLink : Link;
                  return item.href && (
                      <LinkComponent
                      key={index}
                      href={item.href}
                      className={cn(
                          'flex items-center text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground',
                          pathname?.startsWith(item.href) && 'text-primary-foreground font-semibold',
                          item.disabled && 'cursor-not-allowed opacity-80'
                      )}
                      >
                      {item.title}
                      </LinkComponent>
                  )
                }
            )}
            </nav>
        ) : null}
      </>
  );
}
