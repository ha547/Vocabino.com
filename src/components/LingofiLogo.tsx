import React from "react";

interface VocabinoLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "icon" | "white";
  className?: string;
}

export const VocabinoLogo: React.FC<VocabinoLogoProps> = ({ size = "md", variant = "full", className = "" }) => {
  const dimensions = { sm: 40, md: 48, lg: 64, xl: 84 }[size];
  return <div className={`vb-logo inline-flex shrink-0 select-none items-center gap-2.5 ${className}`}>
    <img src="/favicon.svg?v=3" alt={variant === "icon" ? "" : "Vocabino logo"} width={dimensions} height={dimensions} style={{ width: dimensions, height: dimensions }} className="vb-logo-mark shrink-0"/>
    {variant !== "icon" && <div className="flex flex-col text-left" style={{ color: variant === "white" ? "#fff" : "#173c3b" }}>
      <span className="font-extrabold leading-none tracking-[-0.055em]" style={{fontSize: dimensions * 0.53}}>Vocabino</span>
      <span className="mt-1 text-[11px] font-medium leading-tight">IELTS Academic practice</span>
    </div>}
  </div>;
};
export const LingofiLogo = VocabinoLogo;
