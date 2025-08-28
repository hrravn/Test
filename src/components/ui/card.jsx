import React from "react";
export function Card({ className="", ...props }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white ${className}`} {...props} />;
}
export function CardHeader({ className="", ...props }) {
  return <div className={`p-4 border-b border-slate-100 ${className}`} {...props} />;
}
export function CardTitle({ className="", ...props }) {
  return <h3 className={`text-base font-semibold ${className}`} {...props} />;
}
export function CardContent({ className="", ...props }) {
  return <div className={`p-4 ${className}`} {...props} />;
}
