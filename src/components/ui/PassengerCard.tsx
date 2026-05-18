import Image from "next/image";
import { ReactNode } from "react";

type PassengerCardProps = {
  name: string;
  subtitle: string;
  imageUrl: string;
  isAbsent?: boolean;
  action?: ReactNode;
  indicatorColor?: string; // e.g. "bg-secondary", "bg-outline-variant"
  className?: string;
  onClick?: () => void;
};

export default function PassengerCard({
  name,
  subtitle,
  imageUrl,
  isAbsent = false,
  action,
  indicatorColor,
  className = "",
  onClick,
}: PassengerCardProps) {
  const ContainerTag = onClick ? "button" : "div";

  return (
    <ContainerTag
      onClick={onClick}
      className={`flex items-center gap-md p-md rounded-xl border shadow-sm relative overflow-hidden transition-colors w-full text-left
        ${
          isAbsent
            ? "bg-surface-bright border-outline-variant hover:bg-surface-container"
            : "bg-surface border-outline-variant hover:bg-surface-container-low"
        }
        ${className}
      `}
    >
      {indicatorColor && (
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${indicatorColor}`} />
      )}
      
      <div
        className={`w-12 h-12 rounded-full overflow-hidden shrink-0 border border-surface-variant relative
          ${isAbsent ? "opacity-60 grayscale" : ""}
        `}
      >
        <Image src={imageUrl} alt={name} fill className="object-cover" sizes="48px" />
      </div>

      <div className={`flex-1 ${isAbsent ? "opacity-80" : ""}`}>
        <h4 className="font-body-md text-body-md font-semibold text-on-surface">
          {name}
        </h4>
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          {subtitle}
        </p>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </ContainerTag>
  );
}
