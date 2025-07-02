import type { SVGProps } from "react";

export function DevConnectLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12.22 18.29a3.25 3.25 0 0 0 3.23-4.48 3.25 3.25 0 0 0-3.23-1.56h-1.45v6.04h1.45Z" />
      <path d="M12.22 12.25a3.25 3.25 0 0 0 3.23-1.57A3.25 3.25 0 0 0 12.22 6.2h-1.45v6.05h1.45Z" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    </svg>
  );
}
