import type { SVGProps } from 'react';

export function CosmicStreamLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        d="M128 24a104 104 0 10104 104A104.1 104.1 0 00128 24zm0 192a88 88 0 1188-88 88.1 88.1 0 01-88 88z"
        fill="currentColor"
      />
      <path
        d="M168 128a40 40 0 11-40-40 40 40 0 0140 40z"
        fill="currentColor"
        className="text-primary"
      />
      <path d="M104 128a24 24 0 1124-24 24 24 0 01-24 24z" fill="currentColor" className="text-accent" />
    </svg>
  );
}
