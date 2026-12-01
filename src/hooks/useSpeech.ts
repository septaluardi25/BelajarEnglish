import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import toast from 'react-hot-toast';
import { useProgressStore } from '../store/progressStore.js';

const PREFERRED_VOICE_PATTERNS = [
  'google us english',
  'samantha',
  'aria',
  'natural',
];

let activeSpeakingId: string | null = null;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function setActiveSpeakingId(nextId: string | null): void {
  if (activeSpeakingId === nextId) {
    return;
  }
  activeSpeakingId = nextId;
  notifyListeners();
}

function subscribeSpeakingId(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSpeakingIdSnapshot(): string | null {
  return activeSpeakingId;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function sanitizeSpeechText(raw: string): string {
  return raw.replace(/\s*\/\s*/g, ', ').trim();
}

export function stopAllSpeech(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
  setActiveSpeakingId(null);
}

function pickEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (voices.length === 0) {
    return null;
  }

  const usVoices = voices.filter((voice) => {
    const lang = voice.lang.toLowerCase().replace('_', '-');
    return lang === 'en-us';
  });

  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const preferred = usVoices.find((voice) =>
      voice.name.toLowerCase().includes(pattern)
    );
    if (preferred) {
      return preferred;
    }
  }

  if (usVoices[0]) {
    return usVoices[0];
  }

  const anyEnglish = voices.find((voice) =>
    voice.lang.toLowerCase().startsWith('en')
  );
  return anyEnglish ?? null;
}

export interface UseSpeechResult {
  isSupported: boolean;
  speakingId: string | null;
  speak: (text: string, speechId: string) => void;
  stop: () => void;
}

export function useSpeech(): UseSpeechResult {
  const isSupported = isSpeechSynthesisSupported();
  const speechRate = useProgressStore((state) => state.speechRate);
  const speakingId = useSyncExternalStore(
    subscribeSpeakingId,
    getSpeakingIdSnapshot,
    () => null
  );

  const selectedVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const ownedSpeechIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isSupported) {
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      selectedVoiceRef.current = pickEnglishVoice(voices);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      if (
        ownedSpeechIdRef.current !== null &&
        activeSpeakingId === ownedSpeechIdRef.current
      ) {
        window.speechSynthesis.cancel();
        setActiveSpeakingId(null);
      }
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    ownedSpeechIdRef.current = null;
    stopAllSpeech();
  }, []);

  const speak = useCallback(
    (text: string, speechId: string) => {
      if (!isSupported) {
        toast.error('Browser kamu belum mendukung fitur suara.');
        return;
      }

      if (activeSpeakingId === speechId) {
        stop();
        return;
      }

      const cleanText = sanitizeSpeechText(text);
      if (!cleanText) {
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = speechRate;

      const voice =
        selectedVoiceRef.current ??
        pickEnglishVoice(window.speechSynthesis.getVoices());
      if (voice) {
        selectedVoiceRef.current = voice;
        utterance.voice = voice;
      }

      ownedSpeechIdRef.current = speechId;
      setActiveSpeakingId(speechId);

      utterance.onend = () => {
        if (activeSpeakingId === speechId) {
          ownedSpeechIdRef.current = null;
          setActiveSpeakingId(null);
        }
      };

      utterance.onerror = (event) => {
        if (activeSpeakingId === speechId) {
          ownedSpeechIdRef.current = null;
          setActiveSpeakingId(null);
        }
        if (event.error !== 'canceled' && event.error !== 'interrupted') {
          toast.error('Gagal memutar suara. Coba klik lagi.');
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, speechRate, stop]
  );

  return {
    isSupported,
    speakingId,
    speak,
    stop,
  };
}
