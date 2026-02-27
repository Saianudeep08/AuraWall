"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutGrid, Sparkles, UserPlus, LogIn, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { user, loading: userLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState('login');
  // Default to admin for easier initial testing
  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('123456');
  const [displayName, setDisplayName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && !userLoading) {
      router.push('/');
    }
  }, [user, userLoading, router]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !db) return;
    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Missing Fields",
        description: "Please enter both email and password.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (activeTab === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: "Welcome Back",
          description: "Successfully signed in to AuraWall.",
        });
      } else {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = result.user;

        // Update profile with display name
        await updateProfile(firebaseUser, { displayName });

        // Check if this is the designated admin email
        const role = email.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'user';

        // Initialize user document in Firestore
        const userRef = doc(db, 'users', firebaseUser.uid);
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: displayName || firebaseUser.email?.split('@')[0],
          photoURL: null,
          role: role,
          createdAt: Date.now(),
        });

        toast({
          title: "Account Created",
          description: role === 'admin' ? "Welcome, Administrator!" : "Welcome to the AuraWall community!",
        });
      }
    } catch (error: any) {
      console.error('Authentication failed:', error);
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message || "Please check your credentials and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (userLoading) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-secondary/20 border-border aura-glow overflow-hidden">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4 aura-glow">
              <LayoutGrid className="w-7 h-7 text-white" />
            </div>
            <CardTitle className="text-2xl font-headline tracking-tight">AuraWall Account</CardTitle>
            <CardDescription>
              Join our community of digital aesthetic enthusiasts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-background/50">
                <TabsTrigger value="login" className="gap-2">
                  <LogIn className="w-4 h-4" />
                  Log In
                </TabsTrigger>
                <TabsTrigger value="signup" className="gap-2">
                  <UserPlus className="w-4 h-4" />
                  Sign Up
                </TabsTrigger>
              </TabsList>
              
              <form onSubmit={handleEmailAuth} className="space-y-4">
                <TabsContent value="login" className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email Address</Label>
                      <Input 
                        id="login-email" 
                        type="email" 
                        placeholder="name@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password">Password</Label>
                      <Input 
                        id="login-password" 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-11 text-lg font-headline bg-primary text-white hover:bg-primary/90 gap-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
                      Log In
                    </Button>
                    <div className="mt-4 p-3 rounded-lg bg-background/50 border border-border text-center">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Prototype Credentials</p>
                      <p className="text-[11px] text-accent">Admin: admin@gmail.com</p>
                      <p className="text-[11px] text-primary-foreground/70">User: user@gmail.com</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Password: 123456</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="signup" className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Display Name</Label>
                      <Input 
                        id="signup-name" 
                        type="text" 
                        placeholder="Aura Enthusiast" 
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email Address</Label>
                      <Input 
                        id="signup-email" 
                        type="email" 
                        placeholder="name@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <Input 
                        id="signup-password" 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-11 text-lg font-headline bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 animate-pulse" />}
                      Create Account
                    </Button>
                  </div>
                </TabsContent>
              </form>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
