'use client';

import { diagnosePlant } from '@/ai/flows/diagnose-plant-flow';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2, ScanLine, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';

function LoadingOverlay({ isAnalyzing, progress }: { isAnalyzing: boolean; progress: number }) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity',
        isAnalyzing ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-4">
        <p className="text-lg font-medium text-foreground">Analyzing your plant...</p>
        <p className="text-sm text-muted-foreground">This may take a few moments.</p>
        <Progress value={progress} className="w-full" />
        <p className="text-sm font-semibold text-primary">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}

export function AnalyzePlant() {
  const router = useRouter();
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!showCamera) return;

    let stream: MediaStream;
    const getCameraPermission = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
        setShowCamera(false);
      }
    };

    getCameraPermission();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [showCamera, toast]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnalyzing && progress < 90) {
      timer = setTimeout(() => {
        setProgress(prev => prev + Math.random() * 10);
      }, 500);
    } else if (isAnalyzing && progress >= 90 && progress < 99) {
      timer = setTimeout(() => {
        setProgress(prev => Math.min(prev + 1, 99));
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [isAnalyzing, progress]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setPhoto(e.target?.result as string);
        setShowCamera(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const takePicture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const imageToAnalyze = canvas.toDataURL('image/jpeg');
        setPhoto(imageToAnalyze);
        setShowCamera(false);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!photo) {
      toast({
        variant: 'destructive',
        title: 'No Image Provided',
        description: 'Please upload or take a photo of your plant.',
      });
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    try {
      const result = await diagnosePlant({
        photoDataUri: photo,
        description: 'A plant leaf',
      });

      setProgress(95);

      if (!result.identification.isPlant) {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: "The image doesn't appear to be a plant. Please try another photo.",
        });
        setIsAnalyzing(false);
        return;
      }
      
      sessionStorage.setItem('analysisResult', JSON.stringify({ ...result, photo }));

      setProgress(100);
      setTimeout(() => router.push(`/analysis/${Date.now()}`), 200);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong during the analysis. Please try again.',
      });
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      <LoadingOverlay isAnalyzing={isAnalyzing} progress={progress} />
      <Card className="mx-auto max-w-2xl shadow-lg">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {photo && !showCamera && (
              <div className="relative">
                <img src={photo} alt="Plant to analyze" className="mx-auto max-h-[60vh] rounded-md" />
                <Button variant="destructive" size="sm" className="absolute right-2 top-2" onClick={() => setPhoto(null)}>
                  Remove
                </Button>
              </div>
            )}
            {!photo && (
              <div className="flex h-64 w-full flex-col items-center justify-center rounded-md border-2 border-dashed">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Button variant="outline" size="lg" onClick={() => document.getElementById('picture-upload')?.click()}>
                    <Upload className="mr-2 h-5 w-5" />
                    Upload Image
                  </Button>
                  <input id="picture-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  <Button variant="outline" size="lg" onClick={() => setShowCamera(true)}>
                    <Camera className="mr-2 h-5 w-5" />
                    Capture Image
                  </Button>
                </div>
              </div>
            )}
            <Button onClick={handleAnalyze} disabled={isAnalyzing || !photo} className="w-full" size="lg">
              {isAnalyzing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <ScanLine className="mr-2 h-5 w-5" />}
              Analyze Image
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showCamera} onOpenChange={setShowCamera}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Capture Image</DialogTitle>
            <DialogDescription>Position your plant in the frame and take a picture.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4">
            <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted />
            {hasCameraPermission === false && (
              <Alert variant="destructive">
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>Please allow camera access to use this feature.</AlertDescription>
              </Alert>
            )}
            <Button onClick={takePicture} disabled={hasCameraPermission === false}>
              <Camera className="mr-2 h-5 w-5" />
              Take Picture
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <canvas ref={canvasRef} className="hidden" />
    </>
  );
}
