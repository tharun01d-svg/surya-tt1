import React, { useState, useEffect, useRef } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  maxWidth?: number;
}

// Memory cache to keep track of ready Object URLs or processed sources within a session
const SESSION_CACHE = new Map<string, string>();

// Simple, lightweight IndexedDB wrapper to avoid pulling in external NPM load packages
const DB_NAME = 'studio_ink_performance_cache';
const STORE_NAME = 'webp_images';
const DB_VERSION = 1;

function initIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getFromIndexedDB(key: string): Promise<Blob | null> {
  try {
    const db = await initIndexedDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function saveToIndexedDB(key: string, blob: Blob): Promise<void> {
  try {
    const db = await initIndexedDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(blob, key);
  } catch {
    // Silent fail on sandbox restrictions or disk issues
  }
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  priority = false,
  maxWidth,
  ...props
}: OptimizedImageProps) {
  const [renderedSrc, setRenderedSrc] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isIntersected, setIsIntersected] = useState(priority);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // 1. Setup intersection observer for non-priority lazy loading
  useEffect(() => {
    if (priority) {
      setIsIntersected(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersected(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '200px', // Load images early when they are 200px away from the screen edge
        threshold: 0.01,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // 2. Transcode, compress, resize, and Cache-Delivery Process
  useEffect(() => {
    if (!isIntersected || !src) return;

    let isCancelled = false;

    // Check if the exact source is already cached in memory during this session
    if (SESSION_CACHE.has(src)) {
      setRenderedSrc(SESSION_CACHE.get(src)!);
      setIsLoaded(true);
      return;
    }

    const processAndCompress = async () => {
      // Unsplash images are pre-optimized on their global CDN. Let's inject parameters directly
      if (src.includes('images.unsplash.com')) {
        try {
          const urlObj = new URL(src);
          urlObj.searchParams.set('auto', 'format');
          // Serve WebP explicitly
          urlObj.searchParams.set('fm', 'webp');
          // Compress exactly to 78% which maintains pixel-per-pixel perfection but saves massive weight
          urlObj.searchParams.set('q', '78');
          
          if (maxWidth) {
            urlObj.searchParams.set('w', maxWidth.toString());
          } else if (priority) {
            urlObj.searchParams.set('w', '1400');
          } else {
            urlObj.searchParams.set('w', '640');
          }
          
          const finalUrl = urlObj.toString();
          if (!isCancelled) {
            SESSION_CACHE.set(src, finalUrl);
            setRenderedSrc(finalUrl);
          }
          return;
        } catch {
          if (!isCancelled) setRenderedSrc(src);
          return;
        }
      }

      // Local high-fidelity assets are compressed on-the-fly to modern WebP using HTML5 Canvas Transcoder
      try {
        const cacheKey = `${src}_${maxWidth || 'auto'}`;
        const cachedBlob = await getFromIndexedDB(cacheKey);

        if (cachedBlob) {
          const localUrl = URL.createObjectURL(cachedBlob);
          if (!isCancelled) {
            SESSION_CACHE.set(src, localUrl);
            setRenderedSrc(localUrl);
          }
          return;
        }

        // If not in cache, fetch the asset and transcode to optimized WebP
        const response = await fetch(src);
        const originalBlob = await response.blob();

        const img = new Image();
        img.src = URL.createObjectURL(originalBlob);
        
        img.onload = () => {
          // Calculate high-performance bounding box size
          let targetWidth = img.naturalWidth;
          let targetHeight = img.naturalHeight;
          const userMaxWidth = maxWidth || (priority ? 1200 : 700);

          if (targetWidth > userMaxWidth) {
            const ratio = userMaxWidth / targetWidth;
            targetWidth = userMaxWidth;
            targetHeight = Math.round(targetHeight * ratio);
          }

          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;

          const ctx = canvas.getContext('2d');
          if (ctx) {
            // Apply crisp bicubic scaling rendering context
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

            // Transcode directly to modern WebP with highly optimized quality compression
            canvas.toBlob(
              async (webpBlob) => {
                if (!webpBlob) {
                  // Fallback if transcoding fails
                  const fallbackUrl = URL.createObjectURL(originalBlob);
                  if (!isCancelled) {
                    setRenderedSrc(fallbackUrl);
                  }
                  return;
                }

                await saveToIndexedDB(cacheKey, webpBlob);
                const webpUrl = URL.createObjectURL(webpBlob);

                if (!isCancelled) {
                  SESSION_CACHE.set(src, webpUrl);
                  setRenderedSrc(webpUrl);
                }

                // Revoke initial loader object to shield memory leaks
                URL.revokeObjectURL(img.src);
              },
              'image/webp',
              0.80 // 80% lossy compression for peak aesthetics vs speed ratio
            );
          } else {
            // Fallback context
            const fallbackUrl = URL.createObjectURL(originalBlob);
            if (!isCancelled) setRenderedSrc(fallbackUrl);
          }
        };

        img.onerror = () => {
          if (!isCancelled) setRenderedSrc(src);
        };
      } catch {
        if (!isCancelled) setRenderedSrc(src);
      }
    };

    processAndCompress();

    return () => {
      isCancelled = true;
    };
  }, [src, isIntersected, maxWidth, priority]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  // Build the correct visual state combinations
  const imageClasses = `
    w-full h-full object-cover transition-all duration-700 ease-out 
    ${isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.015] blur-md'}
    ${className}
  `;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-[#0c0c0c] select-none"
    >
      {/* 4. Elegant Black Gold Shimmer Skeleton to prevent layout shift */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900/40 to-zinc-950 bg-[length:200%_100%] animate-[shimmer_2.5s_infinite]" />
          {/* Subtle luxurious gold spin outline */}
          <div className="relative z-10 w-5 h-5 border border-studio-gold/15 border-t-studio-gold rounded-full animate-spin" />
        </div>
      )}

      {/* 5. Actual WebP Compressed Progressive Node */}
      {renderedSrc && (
        <img
          ref={imgRef}
          src={renderedSrc}
          alt={alt}
          onLoad={handleImageLoad}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className={imageClasses}
          referrerPolicy="no-referrer"
          {...props}
        />
      )}

      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
