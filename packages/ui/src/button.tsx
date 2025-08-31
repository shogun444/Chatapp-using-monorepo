"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  onClick: ()=>void
}
export const Button = ({ children, className,onClick}: ButtonProps) => {

  return (
    <button
    style={{
      borderRadius : 5,
      padding :5,
      backgroundColor : "#211E1E",
      borderColor : "#070606ff"
    }}
      className={className}
      onClick={  onClick }
    >
      {children}
    </button>
  );
};
