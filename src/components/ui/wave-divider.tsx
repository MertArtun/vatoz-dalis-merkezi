import { cn } from "@/lib/utils";

interface WaveDividerProps {
  className?: string;
  variant?: "top" | "bottom" | "both";
  color?: "primary" | "secondary" | "accent";
  height?: "sm" | "md" | "lg";
}

export function WaveDivider({ 
  className, 
  variant = "bottom", 
  color = "primary",
  height = "md" 
}: WaveDividerProps) {
  const heights = {
    sm: "h-8",
    md: "h-12", 
    lg: "h-16"
  };

  const colors = {
    primary: "text-brand-primary-500",
    secondary: "text-brand-secondary-400",
    accent: "text-brand-accent-500"
  };

  const WaveShape = ({ flip = false }: { flip?: boolean }) => (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={cn(
        "w-full h-full fill-current",
        colors[color],
        flip && "rotate-180"
      )}
    >
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
    </svg>
  );

  return (
    <div className={cn("relative", heights[height], className)}>
      {(variant === "top" || variant === "both") && (
        <div className="absolute top-0 left-0 right-0 h-full">
          <WaveShape flip={true} />
        </div>
      )}
      {(variant === "bottom" || variant === "both") && (
        <div className="absolute bottom-0 left-0 right-0 h-full">
          <WaveShape />
        </div>
      )}
    </div>
  );
}

// Animated wave divider
export function AnimatedWaveDivider({ 
  className, 
  variant = "bottom", 
  color = "primary",
  height = "md" 
}: WaveDividerProps) {
  const heights = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16"
  };

  return (
    <div className={cn("relative overflow-hidden", heights[height], className)}>
      <div className="absolute inset-0 flex items-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-secondary-400 to-transparent opacity-30" />
      </div>
      <div className="absolute inset-0 wave-divider">
        <WaveDivider variant={variant} color={color} height={height} className="opacity-20" />
      </div>
    </div>
  );
}
