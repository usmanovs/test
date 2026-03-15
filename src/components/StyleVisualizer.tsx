import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Camera, RefreshCw, Check, Scissors, Loader2, Video, Play } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export const StyleVisualizer = ({ t }: { t: any }) => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(t.styles[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVideoProcessing, setIsVideoProcessing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setVideoUrl(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    setIsCameraOpen(true);
    setImage(null);
    setResult(null);
    setVideoUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsCameraOpen(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleVisualize = async () => {
    if (!image || isProcessing) return;

    setIsProcessing(true);
    setVideoUrl(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: selectedStyle.prompt,
            },
          ],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setResult(`data:image/png;base64,${part.inlineData.data}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        console.error("No image returned from Gemini");
      }
    } catch (error) {
      console.error("Visualization Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!result || isVideoProcessing) return;

    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await window.aistudio.openSelectKey();
    }

    setIsVideoProcessing(true);
    try {
      const apiKey = process.env.API_KEY;
      const ai = new GoogleGenAI({ apiKey });
      const base64Data = result.split(',')[1];
      const mimeType = result.split(';')[0].split(':')[1];

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `A cinematic video of a person with a ${selectedStyle.label} hairstyle, turning their head slowly to show the haircut from different angles. High quality, realistic lighting.`,
        image: {
          imageBytes: base64Data,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': apiKey || '',
          },
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      }
    } catch (error) {
      console.error("Video Generation Error:", error);
      if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        await window.aistudio.openSelectKey();
      }
    } finally {
      setIsVideoProcessing(false);
    }
  };

  return (
    <section id="visualizer" className="py-32 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl mb-6">{t.title} <span className="text-gold italic">{t.titleItalic}</span></h2>
            <p className="text-white/50 text-lg font-light">
              {t.subtitle}
            </p>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-gold">
            [ AI Lab ]
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Area */}
          <div className="space-y-8">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-white/5 flex items-center justify-center group">
              {isCameraOpen ? (
                <div className="relative w-full h-full">
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-8 left-0 w-full flex justify-center gap-4 px-6">
                    <button 
                      onClick={capturePhoto}
                      className="flex-1 py-4 bg-gold text-white rounded-full text-sm font-medium uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      <Camera className="w-5 h-5" />
                      {t.capture}
                    </button>
                    <button 
                      onClick={stopCamera}
                      className="px-6 py-4 bg-white/10 backdrop-blur-md text-white rounded-full text-sm font-medium uppercase tracking-widest"
                    >
                      {t.cancel}
                    </button>
                  </div>
                  <canvas ref={canvasRef} className="hidden" />
                </div>
              ) : image ? (
                <>
                  <img src={image} alt="Original" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="px-6 py-3 bg-white text-dark rounded-full text-xs font-mono uppercase tracking-widest"
                    >
                      {t.change}
                    </button>
                    <button 
                      onClick={startCamera}
                      className="px-6 py-3 bg-gold text-white rounded-full text-xs font-mono uppercase tracking-widest"
                    >
                      {t.camera}
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-12">
                  <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <Upload className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="text-xl font-serif mb-2">{t.upload}</h4>
                  <p className="text-white/30 text-sm font-light mb-8">JPEG or PNG, max 5MB</p>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="px-8 py-4 bg-gold text-white rounded-full text-sm font-medium uppercase tracking-widest hover:bg-white hover:text-dark transition-all"
                    >
                      {t.upload}
                    </button>
                    <button 
                      onClick={startCamera}
                      className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full text-sm font-medium uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                    >
                      <Camera className="w-5 h-5" />
                      {t.camera}
                    </button>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleUpload} 
                className="hidden" 
                accept="image/*"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.select}</label>
              <div className="grid grid-cols-2 gap-4">
                {t.styles.map((style: any) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      selectedStyle.id === style.id 
                      ? 'border-gold bg-gold/10 text-gold' 
                      : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{style.label}</span>
                      {selectedStyle.id === style.id && <Check className="w-4 h-4" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.button
                disabled={!image || isProcessing}
                onClick={handleVisualize}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-white text-dark rounded-full font-medium uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gold hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.processing}
                  </>
                ) : (
                  <>
                    <Scissors className="w-5 h-5" />
                    {t.visualize}
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {result && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    disabled={isVideoProcessing}
                    onClick={handleGenerateVideo}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-5 bg-gold text-white rounded-full font-medium uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isVideoProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t.videoProcessing}
                      </>
                    ) : (
                      <>
                        <Video className="w-5 h-5" />
                        {t.generateVideo}
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Result Area */}
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-white/5 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {videoUrl ? (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative w-full h-full"
                >
                  <video 
                    src={videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6 px-4 py-2 bg-gold/80 backdrop-blur-md rounded-full flex items-center gap-2">
                    <Play className="w-3 h-3 text-white fill-white" />
                    <span className="text-[10px] font-mono text-white uppercase tracking-widest">{t.videoReady}</span>
                  </div>
                </motion.div>
              ) : result ? (
                <motion.img
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={result}
                  alt="Result"
                  className="w-full h-full object-cover"
                />
              ) : isProcessing || isVideoProcessing ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <Loader2 className="w-12 h-12 text-gold animate-spin mx-auto mb-4" />
                  <p className="text-white/30 font-mono text-[10px] uppercase tracking-[0.2em]">
                    {isVideoProcessing ? t.videoProcessing : t.processing}
                  </p>
                </motion.div>
              ) : (
                <div className="text-center p-12 opacity-20">
                  <Camera className="w-16 h-16 mx-auto mb-4" />
                  <p className="font-serif italic text-xl">Waiting for visualization...</p>
                </div>
              )}
            </AnimatePresence>
            
            {(result || videoUrl) && !isProcessing && !isVideoProcessing && (
              <div className="absolute bottom-8 right-8 flex gap-4">
                <button 
                  onClick={() => {
                    setResult(null);
                    setVideoUrl(null);
                  }}
                  className="w-12 h-12 rounded-full bg-dark/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gold transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
