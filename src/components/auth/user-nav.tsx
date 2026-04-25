'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { signOut } from '@/firebase/auth/service';
import { useUser } from '@/firebase/auth/use-user';
import { LogOut, Loader2, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export function UserNav({ mobile = false }: { mobile?: boolean }) {
  const { user, loading } = useUser();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  if (loading) {
    return <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />;
  }

  if (!user) {
    return (
      <div className={cn('flex items-center gap-2', mobile && 'w-full flex-col')}>
        <Link href="/login" className="w-full">
          <Button variant={mobile ? 'outline' : 'link'} className={cn('w-full', !mobile && 'text-primary-foreground hover:text-primary-foreground/90')}>
            Log In
          </Button>
        </Link>
        <Link href="/signup" className="w-full">
          <Button variant={mobile ? 'default' : 'secondary'} className={cn('w-full', !mobile && 'bg-primary-foreground text-primary hover:bg-primary-foreground/90')}>
            Sign Up
          </Button>
        </Link>
      </div>
    );
  }
  
  if (mobile) {
     return (
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
           <Button variant="ghost" className="flex w-full items-center justify-start gap-2 p-2 text-lg text-foreground">
             <Avatar className="h-10 w-10">
                <AvatarFallback>
                  <User className="h-5 w-5 text-primary" />
                </AvatarFallback>
            </Avatar>
            <div className='text-left'>
              <p className="text-sm font-medium leading-none">{user.displayName || 'User'}</p>
              <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuItem onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
     );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarFallback>
              <User className="h-5 w-5 text-primary" />
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.displayName || 'User'}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
