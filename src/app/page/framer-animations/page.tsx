"use client";
import "./styles.css";
import React, { useState } from "react";
import { motion } from "framer-motion";
import AutoCount from "./components/AutoCount";
import AutoScroll from "./components/AutoScroll";
import Bounce from "./components/Bounce";
import LayoutChange from "./components/LayoutChange";

const items = ["Auto Count", "Infinite Scroll", "Bounce", "Layout Change"];

const cardsData = [false, false, false];

export default function App() {
  const [idx, setIdx] = useState<number>(-1);
  const [onHover, setOnHover] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<Array<boolean>>(cardsData);

  const updateArr = (prev: Array<boolean>, i: number) => {
    const newArr = [...cardsData];
    if (prev[i] !== true) {
      newArr[i] = true;
    }

    return newArr;
  };

  console.log("rerender");
  const width = 180;
  return (
    <div className="flex px-40">
      <ul className="gap-4 py-20 space-y-4">
        {items.map((val: string, i: number) => (
          <li key={i}>
            <button
              className={`${
                idx == i ? "bg-gray-400" : ""
              } border-white p-2 rounded-md w-fit text-xs text-start`}
              onClick={() => setIdx(i)}
            >
              {val}
            </button>
          </li>
        ))}
      </ul>
      {/* ${
                  val % 2 == 0 ? "-ml-[20px]" : "-mr-[20px]"
                } */}
      <section className="flex flex-col justify-center items-center h-screen w-full">
        {idx == 0 && <AutoCount />}
        {idx == 1 && (
          <AutoScroll
            direction="up"
            pauseOnHover={onHover}
            height="50vh"
            width="50vh"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((val) => (
              <motion.div
                key={val}
                whileHover={{
                  x: -80,
                  scale: 1.2,
                  background: "red",
                  transition: { duration: 0.5, delay: 0.2 },
                }}
                className={`w-[${width}px] flex rounded-lg bg-white text-black px-3 py-2 -mx-[25px]`}
                onHoverStart={() => setOnHover(true)}
                onHoverEnd={() => setOnHover(false)}
              >
                <div className="border border-black mr-3">Icon {val}</div>
                <div className="flex flex-col">
                  <label>Title</label>
                  <label>Sub Title</label>
                </div>
              </motion.div>
            ))}
          </AutoScroll>
        )}
        {idx == 2 && <Bounce />}
        {idx == 3 && (
          <div className="flex gap-2">
            {cardsData.map((_: boolean, i: number) => {
              if (isOpen.includes(true) && isOpen[i] == false) return;

              return (
                <div
                  key={i}
                  role="button"
                  onClick={() => setIsOpen((prev) => updateArr(prev, i))}
                >
                  <LayoutChange isOpen={isOpen[i]}>
                    <div className="flex flex-col items-center text-black justify-center">
                      <label>click Me!</label>
                      {isOpen[i] && (
                        <label>Description bal bla bla bla bl</label>
                      )}
                    </div>
                  </LayoutChange>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
