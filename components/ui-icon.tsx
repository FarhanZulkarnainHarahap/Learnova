import type { ReactNode, SVGProps } from "react";

/** One authored icon set: 24px grid, 1.8 stroke, round caps (DESIGN.md §8). */
const paths = {
  arrow: <path d="M5 12h13m-5-5 5 5-5 5" />,
  "arrow-left": <path d="M19 12H6m5 5-5-5 5-5" />,
  award: <path d="m12 15 3.5 2 1-4 3-2.7-3.7-1.7L14.2 5 12 8 9.8 5 8.2 8.6l-3.7 1.7 3 2.7 1 4 3.5-2Zm-3 1.5L7.5 22 12 19l4.5 3-1.5-5.5" />,
  book: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V5a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 5.5v14Z" />,
  briefcase: <path d="M9 6V4h6v2m4 0H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm2 5H3m9-2v4" />,
  chart: <path d="M4 19V5m0 14h17M8 16v-5m4 5V7m4 9v-3m4 3V4" />,
  check: <path d="m5 12 4 4L19 6" />,
  "circle-check": <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-4-10 3 3 5-6" />,
  circle: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />,
  clock: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2" />,
  code: <path d="m8 9-3 3 3 3m8-6 3 3-3 3m-2-9-4 12" />,
  database: <path d="M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3Zm0 0v7c0 1.7-3.6 3-8 3s-8-1.3-8-3V5m16 7v7c0 1.7-3.6 3-8 3s-8-1.3-8-3v-7" />,
  eye: <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  "eye-off": <path d="m3 3 18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.7 3.6M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  home: <path d="m3 11 9-8 9 8m-2 0v9H5v-9m5 9v-6h4v6" />,
  info: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-9.5v.5" />,
  alert: <path d="M12 9v4m0 4v.5M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-7 9 7 4 7-4m-14 5 7 4 7-4" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />,
  lock: <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />,
  logout: <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m5-4 4-4-4-4m4 4H9" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  pen: <path d="m12 20 9-9-4-4-9 9-1 5 5-1ZM14 10l4 4M4 4h6" />,
  phone: <path d="M7 2h10v20H7zM11 18h2" />,
  play: <path d="m9 7 8 5-8 5V7Z" />,
  search: <path d="m21 21-4.3-4.3m2.3-5.2a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
  users: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.9m-2-12a4 4 0 0 1 0 7.8" />,
  video: <path d="m16 10 5-3v10l-5-3M3 6h13v12H3z" />,
  wallet: <path d="M4 5h16v15H4a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h13m-1 10h.01" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, className = "size-5", ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
