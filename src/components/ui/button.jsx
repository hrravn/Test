import React from "react";
export function Button({ className="", variant="default", ...props }) {
  const base = "inline-flex items-center justify-center whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors border";
  const variants = {
    default: "bg-slate-900 text-white border-slate-900 hover:bg-slate-800",
    outline: "bg-white text-slate-900 border-slate-300 hover:bg-slate-50",
    ghost: "bg-transparent border-transparent hover:bg-slate-100",
  };
  return <button className={`${base} ${variants[variant] || variants.default} ${className}`} {...props} />;
}
