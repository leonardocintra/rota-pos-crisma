import { ReactNode } from "react";

type VehicleCardProps = {
  title: string;
  subtitle: string;
  icon?: string;
  selected?: boolean;
  action?: ReactNode;
  onClick?: () => void;
  layout?: "vertical" | "horizontal";
};

export default function VehicleCard({
  title,
  subtitle,
  icon = "directions_car",
  selected = false,
  action,
  onClick,
  layout = "vertical",
}: VehicleCardProps) {
  const isVertical = layout === "vertical";
  const ContainerTag = onClick ? "button" : "div";

  if (isVertical) {
    return (
      <ContainerTag
        onClick={onClick}
        className={`flex flex-col items-start gap-md p-md rounded-xl text-left transition-all relative overflow-hidden group w-full
          ${
            selected
              ? "bg-primary-fixed border-2 border-primary"
              : "bg-surface-container border border-outline-variant hover:bg-surface-container-high"
          }
        `}
      >
        {selected && (
          <div className="absolute top-0 right-0 p-sm text-primary">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
          </div>
        )}

        <div
          className={`p-2 rounded-lg transition-colors ${
            selected
              ? "bg-primary text-on-primary"
              : "bg-surface text-on-surface-variant group-hover:text-primary"
          }`}
        >
          <span className="material-symbols-outlined">{icon}</span>
        </div>

        <div>
          <h4
            className={`font-body-md text-body-md font-semibold ${
              selected ? "text-on-primary-fixed" : "text-on-surface"
            }`}
          >
            {title}
          </h4>
          <p
            className={`font-label-sm text-label-sm ${
              selected ? "text-on-primary-fixed-variant" : "text-on-surface-variant"
            }`}
          >
            {subtitle}
          </p>
        </div>
      </ContainerTag>
    );
  }

  // Horizontal layout
  return (
    <ContainerTag
      onClick={onClick}
      className="bg-surface rounded-xl p-md flex items-center justify-between border border-outline-variant shadow-sm hover:shadow-md transition-shadow w-full text-left"
    >
      <div className="flex items-center gap-sm">
        <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-lg text-on-surface-variant">
          <span className="material-symbols-outlined text-[28px]">{icon}</span>
        </div>
        <div>
          <h3 className="font-body-lg text-body-lg font-semibold text-on-surface">
            {title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant font-mono mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
      {action && <div>{action}</div>}
    </ContainerTag>
  );
}
