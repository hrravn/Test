import React from "react";
export const Input = React.forwardRef(function Input({ className="", ...props }, ref) {
  return <input ref={ref} className={`h-9 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-slate-400 ${className}`} {...props} />;
});
