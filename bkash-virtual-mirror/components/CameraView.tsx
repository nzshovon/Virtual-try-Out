
import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';

interface CameraViewProps {
  onCapture: (base64Image: string) => void;
  isProcessing: boolean;
  liveMode: boolean; // Retained for prop signature but functionality hidden
  arOverlay: string | null;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, isProcessing, arOverlay }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [isCameraReady, setIsCameraReady] = useState(false);

  const setupCamera = useCallback(async () => {
    setIsCameraReady(false);
    try {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }

      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          setIsCameraReady(true);
        };
      }
    } catch (err) {
      setError("Camera access is required for the Virtual Mirror experience.");
      console.error("Camera error:", err);
    }
  }, [facingMode]);

  useEffect(() => {
    setupCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, [setupCamera]);

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const handleCapture = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || isProcessing || !isCameraReady) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (facingMode === 'user') {
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
      }
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const base64Data = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
      onCapture(base64Data);
    }
  }, [onCapture, isProcessing, facingMode, isCameraReady]);

  if (error) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-center p-8 rounded-[30px] lg:rounded-[40px] border-2 border-dashed border-slate-700">
        <i className="fas fa-video-slash text-4xl mb-4 text-slate-500"></i>
        <p className="text-slate-300 text-sm mb-4">{error}</p>
        <button onClick={setupCamera} className="px-6 py-2 bg-bkash rounded-full text-xs font-black uppercase tracking-widest text-white">Retry Access</button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-black group overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover transition-opacity duration-500 ${isCameraReady ? 'opacity-100' : 'opacity-0'} ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
      />
      
      {!isCameraReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm z-40">
           <i className="fas fa-circle-notch fa-spin text-bkash text-2xl"></i>
        </div>
      )}

      {arOverlay && (
        <div className="absolute inset-0 z-10 animate-in fade-in duration-700">
          <img src={arOverlay} className="w-full h-full object-cover" alt="AR Style Overlay" />
          <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.6)]"></div>
        </div>
      )}
      
      <canvas ref={canvasRef} className="hidden" />

      {/* Static Overlays */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {!isProcessing && !arOverlay && isCameraReady && (
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="w-full h-full border border-white/10 rounded-[20px] lg:rounded-[30px] flex items-center justify-center">
              <div className="w-full h-px bg-white/5 absolute top-1/2 -translate-y-1/2"></div>
              <div className="w-px h-full bg-white/5 absolute left-1/2 -translate-x-1/2"></div>
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute top-4 lg:top-8 left-4 lg:left-8 flex flex-col space-y-2 z-30">
        <div className="flex items-center space-x-3 bg-black/40 backdrop-blur-xl px-3 py-2 rounded-xl border border-white/10 shadow-xl">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-[8px] lg:text-[10px] font-black uppercase tracking-widest text-white leading-none">Mirror Live</span>
        </div>
      </div>

      <div className="absolute top-4 lg:top-8 right-4 lg:right-8 z-30">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleCamera();
          }}
          className="w-10 h-10 lg:w-12 lg:h-12 bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 text-white flex items-center justify-center hover:bg-bkash transition-all active:scale-90 shadow-xl"
        >
          <i className={`fas fa-sync-alt lg:text-lg transition-transform duration-500 ${facingMode === 'environment' ? 'rotate-180' : ''}`}></i>
        </button>
      </div>

      {!isProcessing && !arOverlay && isCameraReady && (
        <div className="absolute bottom-6 lg:bottom-10 left-0 right-0 flex flex-col items-center space-y-4 z-30">
          <button
            onClick={handleCapture}
            className="flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white text-slate-950 shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 group"
          >
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full border-2 border-slate-950/20 flex items-center justify-center">
              <i className="fas fa-magic lg:text-3xl text-bkash"></i>
            </div>
          </button>
          <p className="text-white text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em] bg-black/60 px-6 py-2 rounded-full backdrop-blur-md border border-white/10">Capture New Style</p>
        </div>
      )}
    </div>
  );
};

export default CameraView;
