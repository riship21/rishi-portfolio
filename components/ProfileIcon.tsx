import type { SVGProps } from "react";

export type ProfileIconName = "code" | "network" | "shield" | "vision" | "teaching" | "data" | "trophy";

export default function ProfileIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: ProfileIconName }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {name === "code" && <><rect x="3" y="5" width="26" height="22" rx="4"/><path d="M3 11h26M12 16l-4 4 4 3m8-7 4 4-4 3m-3-9-2 11"/><circle cx="7" cy="8" r=".8" fill="currentColor" stroke="none"/><circle cx="10" cy="8" r=".8" fill="currentColor" stroke="none"/></>}
      {name === "network" && <><path d="m9 9 6 6m2 2 6 6M17 15l6-6M9 23l6-6"/><circle cx="6" cy="6" r="4"/><circle cx="26" cy="6" r="4"/><circle cx="6" cy="26" r="4"/><circle cx="26" cy="26" r="4"/><circle cx="16" cy="16" r="4"/></>}
      {name === "shield" && <><path d="M16 3 27 7v8c0 7-11 14-11 14S5 22 5 15V7l11-4Z"/><path d="m11 16 3 3 7-7"/></>}
      {name === "vision" && <><path d="M4 11V5h6m12 0h6v6M4 21v6h6m12 0h6v-6"/><circle cx="16" cy="9" r="3"/><path d="m12 15 4-3 4 4 4 1m-8-5-2 9-5 5m5-5 6 1 2 5m-10-12-3 5"/></>}
      {name === "teaching" && <><path d="m2 11 14-7 14 7-14 7-14-7Z"/><path d="M8 15v8c5 4 11 4 16 0v-8m6-4v11"/></>}
      {name === "data" && <><ellipse cx="16" cy="7" rx="11" ry="4"/><path d="M5 7v17c0 2.2 4.9 4 11 4s11-1.8 11-4V7M5 15c0 2.2 4.9 4 11 4s11-1.8 11-4"/></>}
      {name === "trophy" && <><path d="M10 4h12v8c0 5-3 8-6 8s-6-3-6-8V4Zm0 3H5v4c0 4 3 6 7 6m10-10h5v4c0 4-3 6-7 6m-4 3v6m-6 2h12m-10-2h8"/></>}
    </svg>
  );
}
