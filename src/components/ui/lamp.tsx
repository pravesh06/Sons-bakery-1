import React from "react";
import { motion } from "motion/react";

interface LampContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const LampContainer = ({
  children,
  className,
  ...props
}: LampContainerProps) => {
  return (
    <div
      className={`relative flex min-h-[750px] flex-col items-center justify-center overflow-hidden bg-surface-deep w-full rounded-md z-0 ${
        className || ""
      }`}
      {...props}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0">
        {/* Left Conic Gradient Light Beam */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: "conic-gradient(from 70deg at center top, var(--primary) 0%, transparent 60%)",
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] text-on-surface"
        >
          {/* Bottom fade cover */}
          <div className="absolute w-[100%] left-0 bg-surface-deep h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          {/* Left side fade cover */}
          <div className="absolute w-40 h-[100%] left-0 bg-surface-deep bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>

        {/* Right Conic Gradient Light Beam */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: "conic-gradient(from 290deg at center top, transparent 40%, var(--primary) 100%)",
          }}
          className="absolute inset-auto left-1/2 h-56 overflow-visible w-[30rem] text-on-surface"
        >
          {/* Right side fade cover */}
          <div className="absolute w-40 h-[100%] right-0 bg-surface-deep bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          {/* Bottom fade cover */}
          <div className="absolute w-[100%] right-0 bg-surface-deep h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        {/* Ambient background blur covers */}
        <div className="absolute top-1/2 h-48 w-full translate-y-12 bg-surface-deep opacity-50 blur-2xl"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        
        {/* Core lighting circular glow */}
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-primary opacity-35 blur-[80px]"></div>

        {/* Top glow fixture */}
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-primary-container blur-2xl opacity-40"
        ></motion.div>

        {/* Line fixture with glow */}
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-primary"
        ></motion.div>

        {/* Solid top mask to hide unwanted vertical overflow */}
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-surface-deep"></div>
      </div>

      {/* Children content area */}
      <div className="relative z-50 flex -translate-y-40 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};
