import { useCallback, useEffect, useRef, useState } from "react";

export const useSpeachSynthesisApi = () => {
  const [text, setText] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isResumed, setIsResumed] = useState<boolean>(false);
  const [isEnded, setIsEnded] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isEmpty = text.length == 0;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const utterance = new SpeechSynthesisUtterance();
    utterance.onend = () => {
      setIsEnded(true);
      setIsSpeaking(false);
      setIsPaused(false);
      setIsResumed(false);
    };

    utteranceRef.current = utterance;

    return () => {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, []);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !utteranceRef.current) return;

    utteranceRef.current.text = text;
    window.speechSynthesis.speak(utteranceRef.current);
    setIsSpeaking(true);
    setIsEnded(false);
  }, [text]);

  const pause = useCallback(() => {
    if (typeof window === "undefined") return;

    window.speechSynthesis.pause();
    setIsPaused(true);
    setIsSpeaking(false);
    setIsEnded(false);
    setIsResumed(false);
  }, []);

  const resume = useCallback(() => {
    if (typeof window === "undefined") return;

    window.speechSynthesis.resume();
    setIsPaused(false);
    setIsSpeaking(false);
    setIsEnded(false);
    setIsResumed(true);
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined") return;

    window.speechSynthesis.cancel();
    setIsPaused(false);
    setIsResumed(false);

    setIsSpeaking(false);
    setIsEnded(true);
  }, []);

  return {
    text,
    setText,
    isSpeaking,
    isPaused,
    isResumed,
    isEnded,
    isEmpty,
    loading,
    speak,
    pause,
    resume,
    cancel,
    setLoading,
  };
};
