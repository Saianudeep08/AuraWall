"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { adminAiGenerateWallpaper } from '@/ai/flows/admin-ai-generate-wallpaper';
import { Zap, Smartphone, Monitor, ShieldCheck, Loader2, ImagePlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DeviceType, Format } from '@/lib/types';

export default function StudioPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [deviceType, setDeviceType] = useState<DeviceType>('mobile');
  const [format, setFormat] = useState<Format>('normal');
  const [isFeatured, setIsFeatured] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;

    setIsGenerating(true);
    setGeneratedUrl(null);
    setStatusMessage(null);
    try {
      const result = await adminAiGenerateWallpaper({
        promptText: prompt,
        deviceType,
        format
      });
      
      setGeneratedUrl(result.fileUrl || null);
      setStatusMessage(result.message);

      toast({
        title: result.fileUrl ? "Generation Successful" : "Manual Mode Active",
        description: result.message,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Action Failed",
        description: "Something went wrong while communicating with the AI service.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 md:px-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-headline font-bold">Admin <span className="text-primary">Studio</span></h1>
          </div>
          <p className="text-muted-foreground">Authorized access only. Create new wallpapers using AuraWall's AI engine.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-border/50 bg-secondary/20 aura-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent" />
                  AI Generator
                </CardTitle>
                <CardDescription>
                  Describe the theme, style, and mood for your new wallpaper.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="prompt">Prompt Description</Label>
                    <Input 
                      id="prompt" 
                      placeholder="e.g. A futuristic Tokyo skyline at midnight with neon rain"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="bg-background border-border"
                      disabled={isGenerating}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Target Device</Label>
                      <Select 
                        value={deviceType} 
                        onValueChange={(v) => setDeviceType(v as DeviceType)}
                        disabled={isGenerating}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mobile">
                            <div className="flex items-center gap-2">
                              <Smartphone className="w-4 h-4" />
                              Mobile (9:16)
                            </div>
                          </SelectItem>
                          <SelectItem value="pc">
                            <div className="flex items-center gap-2">
                              <Monitor className="w-4 h-4" />
                              PC (16:9)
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
                        disabled={isGenerating}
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

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <div className="space-y-0.5">
                      <Label className="text-base">Mark as Featured</Label>
                      <p className="text-xs text-muted-foreground">Showcase this on the home page top collection.</p>
                    </div>
                    <Switch 
                      checked={isFeatured} 
                      onCheckedChange={setIsFeatured} 
                      disabled={isGenerating}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-headline aura-glow bg-primary hover:bg-primary/90" 
                    disabled={isGenerating || !prompt}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <ImagePlus className="mr-2 h-5 w-5" />
                        Generate Request
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {(generatedUrl || statusMessage) && (
              <Card className={`overflow-hidden ${generatedUrl ? 'border-accent/50 bg-accent/5' : 'border-yellow-500/50 bg-yellow-500/5'}`}>
                <div className="aspect-video relative bg-muted flex flex-col items-center justify-center p-8 text-center">
                  {generatedUrl ? (
                    <>
                      <CheckCircle2 className="w-16 h-16 text-accent mb-4" />
                      <p className="text-lg font-bold">Successfully Uploaded to Storage</p>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-16 h-16 text-yellow-500 mb-4" />
                      <p className="text-lg font-bold text-yellow-500">Manual Upload Mode Active</p>
                      <p className="text-sm text-muted-foreground mt-2 max-w-md">
                        {statusMessage}
                      </p>
                    </>
                  )}
                </div>
                {generatedUrl && (
                  <CardFooter className="p-4 flex justify-between items-center">
                    <span className="text-xs text-muted-foreground font-mono truncate max-w-[200px]">
                      {generatedUrl}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => window.open(generatedUrl, '_blank')}>
                      View Live
                    </Button>
                  </CardFooter>
                )}
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="bg-secondary/10 border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Storage Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-muted-foreground">Wallpapers Total</span>
                  <span className="text-2xl font-bold font-headline">124</span>
                </div>
                <div className="h-1 w-full bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3"></div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>Mobile (72)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span>PC (52)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button variant="ghost" className="justify-start text-xs h-8">Clear Generation Cache</Button>
                <Button variant="ghost" className="justify-start text-xs h-8">Sync Firestore Database</Button>
                <Button variant="ghost" className="justify-start text-xs h-8 text-destructive">Flush Failed Uploads</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
