const paths = {
  heart: "M12 20s-7.5-4.6-9.2-9.2C1.6 7.400 3.900 4.500 7 4.500c2 0 3.700 1.100 5 3 1.300-1.900 3-3 5-3 3.100 0 5.400 2.900 4.200 6.300C19.500 15.400 12 20 12 20z",
  bag: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  menu: "M4 7h16M4 12h16M4 17h16",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7.500 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  cash: "M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  swap: "M4 8h14l-4-4M20 16H6l4 4",
  chat: "M4 5h16v11H9l-5 4z",
} as const;

export default function Icon({ name, size = 24 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Original teddy drawing, used wherever a photo has not been added yet.
export function Teddy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="#b8aa90"><circle cx="27" cy="28" r="14" /><circle cx="73" cy="28" r="14" /><circle cx="50" cy="54" r="33" /></g>
      <ellipse cx="50" cy="66" rx="17" ry="13" fill="#f7efe0" />
      <g fill="#4a2f1d"><circle cx="39" cy="49" r="3.500" /><circle cx="61" cy="49" r="3.500" /><ellipse cx="50" cy="60" rx="5" ry="3.500" /></g>
      <path d="M50 63v5m-6 2q6 4 12 0" stroke="#4a2f1d" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
