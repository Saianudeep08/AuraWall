
"use client";

import Link from 'next/link';
import { Monitor, Smartphone, LayoutGrid, LogIn, LogOut, User as UserIcon, ShieldCheck } from 'lucide-react';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Navigation() {
  const { user, loading } = useUser();
  const auth = useAuth();

  const handleSignOut = () => {
    if (auth) signOut(auth);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border h-16 flex items-center px-4 md:px-8">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center aura-glow group-hover:bg-accent transition-colors">
            <LayoutGrid className="w-5 h-5 text-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">Aura<span className="text-accent">Wall</span></span>
        </Link>

        <div className="flex items-center gap-1 md:gap-4">
          <Link href="/mobile" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-secondary transition-colors text-sm font-medium">
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </Link>
          <Link href="/pc" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-secondary transition-colors text-sm font-medium">
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">PC</span>
          </Link>

          {isAdmin && (
            <Link href="/studio" className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Studio</span>
            </Link>
          )}

          {!loading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user.photoURL || ''} alt={user.displayName || ''} />
                      <AvatarFallback><UserIcon className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                  <div className="flex items-center justify-start gap-2 p-2 border-b border-border mb-1">
                    <div className="flex flex-col space-y-0.5">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{user.displayName}</p>
                        {isAdmin && <ShieldCheck className="w-3 h-3 text-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      {isAdmin && <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Administrator</span>}
                    </div>
                  </div>
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="outline" size="sm" className="gap-2 border-primary/50 hover:bg-primary/10">
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Button>
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
}
