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
let activeUtterance: SpeechSynthesisUtterance | null = null;
let cachedEnglishVoice: SpeechSynthesisVoice | null = null;
let voicesListenerInitialized = false;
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

function pickEnglishVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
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

function refreshCachedVoice(): void {
  if (!isSpeechSynthesisSupported()) {
    return;
  }
  cachedEnglishVoice = pickEnglishVoice(window.speechSynthesis.getVoices());
}

function ensureVoicesInitialized(): void {
  if (voicesListenerInitialized || !isSpeechSynthesisSupported()) {
    return;
  }
  voicesListenerInitialized = true;
  refreshCachedVoice();

  try {
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener(
        'voiceschanged',
        refreshCachedVoice
      );
      return;
    }
  } catch {
    // Fallback ke properti onvoiceschanged untuk browser/WebView lama
  }

  if ('onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = refreshCachedVoice;
  }
}

export function stopAllSpeech(): void {
  activeUtterance = null;
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
  setActiveSpeakingId(null);
}

export interface UseSpeechResult {
  isSupported: boolean;
  speakingId: string | null;
  speak: (text: string, speechId: string) => void;
  stop: () => void;
}

export interface UseSpeechButtonResult {
  isSupported: boolean;
  isPlaying: boolean;
  speak: (text: string) => void;
  stop: () => void;
}

function speakWithModuleState(
  text: string,
  speechId: string,
  speechRate: number,
  ownedSpeechIdRef: { current: string | null }
): void {
  if (!isSpeechSynthesisSupported()) {
    toast.error('Browser kamu belum mendukung fitur suara.');
    return;
  }

  if (activeSpeakingId === speechId) {
    ownedSpeechIdRef.current = null;
    stopAllSpeech();
    return;
  }

  const cleanText = sanitizeSpeechText(text);
  if (!cleanText) {
    return;
  }

  ensureVoicesInitialized();
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'en-US';
  utterance.rate = speechRate;

  const voice =
    cachedEnglishVoice ??
    pickEnglishVoice(window.speechSynthesis.getVoices());
  if (voice) {
    cachedEnglishVoice = voice;
    utterance.voice = voice;
  }

  // Simpan referensi modul agar tidak terkena GC Chromium sebelum onend
  activeUtterance = utterance;
  ownedSpeechIdRef.current = speechId;
  setActiveSpeakingId(speechId);

  utterance.onend = () => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
    if (activeSpeakingId === speechId) {
      ownedSpeechIdRef.current = null;
      setActiveSpeakingId(null);
    }
  };

  utterance.onerror = (event) => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
    if (activeSpeakingId === speechId) {
      ownedSpeechIdRef.current = null;
      setActiveSpeakingId(null);
    }
    if (event.error !== 'canceled' && event.error !== 'interrupted') {
      toast.error('Gagal memutar suara. Coba klik lagi.');
    }
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Selective hook per tombol audio: hanya me-render ulang jika status `isPlaying`
 * untuk `speechId` ini berubah (maksimal 2 tombol per klik, bukan ratusan tombol).
 */
export function useSpeechButton(speechId: string): UseSpeechButtonResult {
  const isSupported = isSpeechSynthesisSupported();
  const isPlaying = useSyncExternalStore(
    subscribeSpeakingId,
    () => activeSpeakingId === speechId,
    () => false
  );

  const ownedSpeechIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isSupported) {
      return;
    }
    ensureVoicesInitialized();
    return () => {
      if (
        ownedSpeechIdRef.current !== null &&
        activeSpeakingId === ownedSpeechIdRef.current
      ) {
        stopAllSpeech();
      }
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    ownedSpeechIdRef.current = null;
    stopAllSpeech();
  }, []);

  const speak = useCallback(
    (text: string) => {
      const rate = useProgressStore.getState().speechRate;
      speakWithModuleState(text, speechId, rate, ownedSpeechIdRef);
    },
    [speechId]
  );

  return {
    isSupported,
    isPlaying,
    speak,
    stop,
  };
}

export function useSpeech(): UseSpeechResult {
  const isSupported = isSpeechSynthesisSupported();
  const speechRate = useProgressStore((state) => state.speechRate);
  const speakingId = useSyncExternalStore(
    subscribeSpeakingId,
    getSpeakingIdSnapshot,
    () => null
  );

  const ownedSpeechIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isSupported) {
      return;
    }

    ensureVoicesInitialized();

    return () => {
      if (
        ownedSpeechIdRef.current !== null &&
        activeSpeakingId === ownedSpeechIdRef.current
      ) {
        stopAllSpeech();
      }
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    ownedSpeechIdRef.current = null;
    stopAllSpeech();
  }, []);

  const speak = useCallback(
    (text: string, speechId: string) => {
      speakWithModuleState(text, speechId, speechRate, ownedSpeechIdRef);
    },
    [speechRate]
  );

  return {
    isSupported,
    speakingId,
    speak,
    stop,
  };
}
