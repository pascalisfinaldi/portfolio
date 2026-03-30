import React, { ReactNode } from "react";
import Marquee from "react-fast-marquee";

interface AutoScrollProps {
  direction?: "up" | "left" | "down" | "right" | undefined;
  pauseOnHover?: boolean;
  children: Array<ReactNode>;
  height: string;
  width: string;
}

export default function AutoScroll(props: AutoScrollProps) {
  const { direction = "left", pauseOnHover, children, height, width } = props;

  return (
    <Marquee
      direction={direction}
      pauseOnHover={pauseOnHover}
      speed={50}
      style={{
        width: direction == "left" || direction == "right" ? width : height,
        height: direction == "left" || direction == "right" ? height : width,
      }}
    >
      {children}
    </Marquee>
  );
}
