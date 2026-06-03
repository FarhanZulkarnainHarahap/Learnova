import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  arrow: <path d="M5 12h13m-5-5 5 5-5 5" />,
  award: <path d="m12 15 3.5 2 1-4 3-2.7-3.7-1.7L14.2 5 12 8 9.8 5 8.2 8.6l-3.7 1.7 3 2.7 1 4 3.5-2Zm-3 1.5L7.5 22 12 19l4.5 3-1.5-5.5" />,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 13h4" />,
  book: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V5a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 5.5v14Z" />,
  briefcase: <path d="M9 6V4h6v2m4 0H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm2 5H3m9-2v4" />,
  calendar: <path d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />,
  chart: <path d="M4 19V5m0 14h17M8 16v-5m4 5V7m4 9v-3m4 3V4" />,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2" />,
  code: <path d="m8 9-3 3 3 3m8-6 3 3-3 3m-2-9-4 12" />,
  database: <path d="M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3Zm0 0v7c0 1.7-3.6 3-8 3s-8-1.3-8-3V5m16 7v7c0 1.7-3.6 3-8 3s-8-1.3-8-3v-7" />,
  globe: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-20c2.5 2.7 3.4 5.7 3.4 10S14.5 19.3 12 22m0-20c-2.5 2.7-3.4 5.7-3.4 10s.9 7.3 3.4 10M2 12h20" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
  home: <path d="m3 11 9-8 9 8m-2 0v9H5v-9m5 9v-6h4v6" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-7 9 7 4 7-4m-14 5 7 4 7-4" />,
  lock: <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />,
  mail: <path d="M4 4h16v16H4zM4 6l8 7 8-7" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  pen: <path d="m12 20 9-9-4-4-9 9-1 5 5-1ZM14 10l4 4M4 4h6" />,
  phone: <path d="M7 2h10v20H7zM11 18h2" />,
  play: <path d="m9 7 8 5-8 5V7Z" />,
  search: <path d="m21 21-4.3-4.3m2.3-5.2a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" />,
  settings: <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm0-13 1 3 3 .8 2.3-2 2 2-2 2.4.7 3 3 1v2.7l-3 1-.8 3 2 2.3-2 2-2.4-2-3 .7-1 3H10l-1-3-3-.8-2.3 2-2-2 2-2.4-.7-3-3-1v-2.7l3-1 .8-3-2-2.3 2-2 2.4 2 3-.7 1-3H12Z" />,
  star: <path d="m12 2.7 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L12 2.7Z" />,
  users: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.9m-2-12a4 4 0 0 1 0 7.8" />,
  video: <path d="m16 10 5-3v10l-5-3M3 6h13v12H3z" />,
  wallet: <path d="M4 5h16v15H4a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h13m-1 10h.01" />,
};

type IconProps = SVGProps<SVGSVGElement> & { name: keyof typeof paths };

export function Icon({ name, className = "size-5", ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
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
