"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { FaChevronLeft } from "react-icons/fa";
import { useSpeachSynthesisApi } from "../../../hooks/hooks";

export default function TextToSpeech() {
  const { back } = useRouter();
  const {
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
  } = useSpeachSynthesisApi();

  const fetchJoke = () => {
    setText("");
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((res) => res.json())
      .then((data) => {
        setText(`${data.setup}\n\n${data.punchline}`);
      });
  };

  return (
    <div>
      <div className="flex h-16">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="px-4 py-2 font-medium text-primary invisible sm:visible ml-4 flex items-center"
          onClick={back}
        >
          <FaChevronLeft />
          BACK
        </motion.button>
      </div>
      <div className="flex flex-col justify-center items-center h-[92vh] gap-4">
        <label className="">Text To Speech</label>
        <textarea
          disabled={loading}
          placeholder="Input your text here"
          className="p-4 border border-1 rounded-md w-1/4"
          value={text}
          rows={6}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex gap-x-4">
          {isEnded && (
            <button
              disabled={isEmpty}
              onClick={speak}
              className={`${isEmpty ? "text-gray-500" : ""}`}
            >
              Play
            </button>
          )}
          {!isEnded && (
            <button onClick={isPaused ? resume : pause}>
              {isPaused ? "Resume" : "Pause"}
            </button>
          )}
          {!isEnded && <button onClick={cancel}>stop</button>}
          <button onClick={fetchJoke}>
            {isEmpty ? "tell me a" : "another"} Joke!
          </button>
          <button onClick={() => setText("")}>clear</button>
        </div>
      </div>
    </div>
  );
}