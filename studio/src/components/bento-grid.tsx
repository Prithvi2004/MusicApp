'use client';

import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <motion.div
        initial="hidden"
        animate="visible"
        variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {},
        }}
        className={cn(
            "grid grid-cols-12 auto-rows-[22rem] gap-4",
            className
        )}
    >
      {children}
    </motion.div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  header,
  content,
}: {
  className?: string;
  title?: string;
  header?: React.ReactNode;
  content?: React.ReactNode;
}) => {
    const variants = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
        hidden: { opacity: 0, y: 20 },
    };

  return (
    <motion.div
      variants={variants}
      className={cn(
        "row-span-1 rounded-2xl group/bento flex flex-col justify-between p-6 glassmorphism",
        className
      )}
    >
        <div className="flex flex-col h-full">
            {header}
            <div className="mt-4 flex-grow relative">
                {content}
            </div>
        </div>
    </motion.div>
  );
};
