import { forwardRef } from "react";
import type { SVGProps } from "react";
import type { SimpleIcon } from "simple-icons";

export interface SimpleIconProps extends SVGProps<SVGSVGElement> {
  icon: SimpleIcon;
  /** Single brand color (hex) applied to Facebook, LinkedIn, and Tripadvisor. */
  color?: string;
  /** Fixed size in px (mutually exclusive with className width/height classes). */
  size?: number;
}

/**
 * Render a simple-icons brand icon as a React component.
 * `icon` is the object exported by `simple-icons` (e.g. `siInstagram`).
 *
 * - Instagram renders the classic brand gradient logo (exact crisp shapes).
 * - Facebook, LinkedIn and Tripadvisor render their official monochrome
 *   simple-icons glyph filled with the requested brand color.
 *
 * The icon is never colored by slate/amber container classes: the brand
 * color is set with an explicit `fill` on the inner `<path>`.
 */
export default forwardRef<SVGSVGElement, SimpleIconProps>(
  ({ icon, className, size, color, ...props }: SimpleIconProps, ref) => {
    const width = size ?? undefined;
    const height = size ?? undefined;
    const isInstagram = icon.title === "Instagram";

    if (isInstagram) {
      return (
        <svg
          ref={ref}
          viewBox="0 0 24 24"
          width={width}
          height={height}
          className={className}
          {...props}
        >
          <defs>
            <linearGradient
              id={`igGrad-${icon.slug}`}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#FF3B70" />
              <stop offset="50%" stopColor="#F9A01B" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          {/* Exact crisp Instagram gradient logo shapes (brand gradient) */}
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="5"
            ry="5"
            fill={`url(#igGrad-${icon.slug})`}
          />
          <circle cx="12" cy="12" r="4.6" fill="white" />
          <circle cx="12" cy="12" r="2" fill={`url(#igGrad-${icon.slug})`} />
          <rect
            x="15.5"
            y="2.5"
            width="1.6"
            height="4"
            rx="0.8"
            fill={`url(#igGrad-${icon.slug})`}
          />
          <path d={icon.path} fill="white" />
        </svg>
      );
    }

    // Solid brand-color glyph (Facebook, LinkedIn, Tripadvisor ...)
    return (
      <svg
        ref={ref}
        viewBox="0 0 24 24"
        width={width}
        height={height}
        className={className}
        {...props}
      >
        <path d={icon.path} fill={color ?? "currentColor"} />
      </svg>
    );
  }
);
