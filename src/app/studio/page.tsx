
"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { enhanceWallpaperDescription } from '@/ai/flows/admin-ai-enhance-description';
import { Smartphone, Monitor, ShieldCheck, Loader2, Upload, Sparkles, CheckCircle2, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DeviceType, Format } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function StudioPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deviceType, setDeviceType] = useState<DeviceType>('mobile');
  const [format, setFormat] = useState<Format>('normal');
  const [isFeatured, setIsFeatured] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  const handleEnhanceDescription = async () => {
    if (!title && !description) {
      toast({
        variant: "destructive",
        title: "Missing Info",
        description: "Please provide a title or a brief concept first.",
      });
      return;
    }

    setIsEnhancing(true);
    try {
      const result = await enhanceWallpaperDescription({
        title: title || 'Untitled Masterpiece',
        concept: description || 'A beautiful high-end wallpaper',
        deviceType
      });
      
      setDescription(result.enhancedDescription);
      toast({
        title: "Description Refined",
        description: "AI has polished your aesthetic description.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not enhance the description at this time.",
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !fileName) {
      toast({
        variant: "destructive",
        title: "Incomplete Form",
        description: "Please fill in all fields and select a file to upload.",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Wallpaper Published",
        description: `${title} has been added to the gallery.`,
      });
      // Reset form
      setTitle('');
      setDescription('');
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 1500);
  };

  if (loading || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 md:px-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-headline font-bold">Aura <span className="text-primary">Studio</span></h1>
          </div>
          <p className="text-muted-foreground">Admin-only manual upload suite. AI-assisted descriptions active.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-border/50 bg-secondary/20 aura-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5 text-accent" />
                  Manual Upload
                </CardTitle>
                <CardDescription>
                  Enter details and upload your custom wallpaper.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePublish} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Wallpaper Title</Label>
                    <Input 
                      id="title" 
                      placeholder="e.g. Midnight Cyberpunk"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-background border-border"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="description">Aesthetic Description</Label>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-xs gap-1 text-accent hover:text-accent hover:bg-accent/10"
                        onClick={handleEnhanceDescription}
                        disabled={isEnhancing || isSubmitting}
                      >
                        {isEnhancing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        Refine with AI
                      </Button>
                    </div>
                    <Textarea 
                      id="description" 
                      placeholder="Describe the mood, lighting, and textures..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-background border-border min-h-[100px]"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Target Device</Label>
                      <Select 
                        value={deviceType} 
                        onValueChange={(v) => setDeviceType(v as DeviceType)}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mobile">
                            <div className="flex items-center gap-2">
                              <Smartphone className="w-4 h-4" />
                              Mobile (Portrait)
                            </div>
                          </SelectItem>
                          <SelectItem value="pc">
                            <div className="flex items-center gap-2">
                              <Monitor className="w-4 h-4" />
                              PC (Desktop)
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Format Style</Label>
                      <Select 
                        value={format} 
                        onValueChange={(v) => setFormat(v as Format)}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">Normal / Minimal</SelectItem>
                          <SelectItem value="lively">Lively / Vibrant</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Image Asset</Label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-colors ${fileName ? 'border-accent bg-accent/5' : 'border-border hover:border-primary/50 bg-background/50'}`}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleFileChange}
                      />
                      {fileName ? (
                        <div className="flex flex-col items-center gap-2">
                          <CheckCircle2 className="w-8 h-8 text-accent" />
                          <p className="text-sm font-medium">{fileName}</p>
                          <p className="text-xs text-muted-foreground">Click to change</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <ImageIcon className="w-8 h-8 text-muted-foreground" />
                          <p className="text-sm font-medium">Click or drag to upload image</p>
                          <p className="text-xs text-muted-foreground">JPG, PNG or WEBP up to 10MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <div className="space-y-0.5">
                      <Label className="text-base">Mark as Featured</Label>
                      <p className="text-xs text-muted-foreground">Showcase this in the featured collection.</p>
                    </div>
                    <Switch 
                      checked={isFeatured} 
                      onCheckedChange={setIsFeatured} 
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-headline aura-glow bg-primary hover:bg-primary/90" 
                    disabled={isSubmitting || !title || !fileName}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-5 w-5" />
                        Publish Wallpaper
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-secondary/10 border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Admin Privileges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-accent">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authenticated as Admin</span>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <p className="text-xs leading-relaxed">
                    <span className="font-bold text-primary">Security Note:</span> Only administrators can access this page. Your role has been verified via Firestore custom profiles.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Alert variant="default" className="bg-primary/5 border-primary/20">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="text-sm font-bold">Manual Mode</AlertTitle>
              <AlertDescription className="text-xs">
                Automatic generation is disabled. Use the AI Refinement tool to ensure high-quality descriptions.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </main>
    </div>
  );
}
