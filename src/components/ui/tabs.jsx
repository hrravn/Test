import React, { useContext } from "react";
const TabsContext = React.createContext();

export function Tabs({ value, onValueChange, className="", children }) {
  return (
    <div className={className}>
      <TabsContext.Provider value={{ value, onValueChange }}>
        {children}
      </TabsContext.Provider>
    </div>
  );
}

export function TabsList({ className="", ...props }) {
  return <div className={`inline-grid gap-2 rounded-xl border border-slate-200 bg-white p-1 ${className}`} {...props} />;
}

export function TabsTrigger({ value, className="", ...props }) {
  const ctx = useContext(TabsContext);
  const active = ctx?.value === value;
  return (
    <button
      onClick={() => ctx?.onValueChange?.(value)}
      className={`rounded-xl px-3 py-1.5 text-sm ${active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"} ${className}`}
      {...props}
    />
  );
}

export function TabsContent({ value, className="", children, ...props }) {
  const ctx = useContext(TabsContext);
  if (ctx?.value !== value) return null;
  return <div className={className} {...props}>{children}</div>;
}
