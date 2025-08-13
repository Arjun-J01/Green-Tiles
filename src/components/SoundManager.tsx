import React, { useEffect, useRef } from 'react';

const SoundManager: React.FC = () => {
  const ambientRef = useRef<HTMLAudioElement>(null);
  const clickRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Add click sound to interactive elements
    const addClickSounds = () => {
      const buttons = document.querySelectorAll('button, a[href]');
      
      buttons.forEach(button => {
        button.addEventListener('click', () => {
          if (clickRef.current) {
            clickRef.current.currentTime = 0;
            clickRef.current.play().catch(() => {
              // Ignore autoplay restrictions
            });
          }
        });
      });
    };

    // Start ambient sound on first user interaction
    const startAmbient = () => {
      if (ambientRef.current) {
        ambientRef.current.play().catch(() => {
          // Ignore autoplay restrictions
        });
      }
      document.removeEventListener('click', startAmbient);
    };

    document.addEventListener('click', startAmbient);
    addClickSounds();

    return () => {
      document.removeEventListener('click', startAmbient);
    };
  }, []);

  return (
    <>
      {/* Ambient Sound - Very quiet futuristic hum */}
      <audio
        ref={ambientRef}
        loop
        volume={0.1}
        preload="auto"
      >
        {/* Using a data URL for a simple sine wave tone */}
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAXRzkAtQT8G2QJGBCwCBgnNQjL8ARj0Q+TCBcBUgUGCTxQVRAMKi8RAGCOGCxGKgwCGAkKVHMcQAFJCgUA8HJCIEdRKI1FKQjKABQG3gUGMLVZCgAqEAEsA09OV2A0IgExFj1Q1V0MABYB4gzNEjdFLABICA" type="audio/wav" />
      </audio>

      {/* Click Sound - Soft electric click */}
      <audio
        ref={clickRef}
        volume={0.3}
        preload="auto"
      >
        <source src="data:audio/wav;base64,UklGRjIEAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQ4EAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAXRzkAtQT8G2QJGBCwCBgnNQjL8ARj0Q+TCBcBUgUGCTxQVRAMKi8RAGCOGCxGKgwCGAkKVHMcQAFJCgUA8HJCIEdRKI1FKQjKABQG3gUGMLVZCgAqEAEsA09OV2A0IgExFj1Q1V0MABYB4gzNEjdFLABICA" type="audio/wav" />
      </audio>
    </>
  );
};

export default SoundManager;