import React from "react";
export function Badge({ className="", variant="secondary", ...props }) {
  const base = "inline-flex items-center rounded-full px-2 py-0.5 text-xs border";
  const variants = { secondary: "bg-slate-100 text-slate-700 border-slate-200" };
  return <span className={`${base} ${variants[variant] || ""} ${className}`} {...props} />;
}
