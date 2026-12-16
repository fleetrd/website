import type { SVGProps } from "react";
import { LOGOS, type LogoVariant } from "@/brand/logo";

type LogoProps = Omit<SVGProps<SVGSVGElement>, "width" | "height"> & {
  /** Which logo file to render. Default "horizontal". */
  variant?: LogoVariant;
  /** Height in px; the width follows the aspect ratio. Default 32. */
  height?: number;
  /** Accessible name. Default "fleetrd". */
  title?: string;
};

/**
 * The fleetrd logo as inline SVG in `currentColor`. Set the color on a parent:
 * `fg` on page grounds. Keep 0.29× the height clear on every side, and keep the
 * horizontal lockup at 20px tall or more.
 */
export function Logo({
  variant = "horizontal",
  height = 32,
  title = "fleetrd",
  ...rest
}: LogoProps) {
  const logo = LOGOS[variant];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${logo.width} ${logo.height}`}
      height={height}
      width={(height * logo.width) / logo.height}
      role="img"
      aria-label={title}
      fill="currentColor"
      {...rest}
    >
      {logo.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
