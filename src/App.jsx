import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { LogIn, LogOut, Cloud, SignalHigh, Clock3, Database, RefreshCw } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// --- Demo data -------------------------------------------------------
const now = new Date();
function hhmm(d) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
const demoSpot = Array.from({ length: 24 }, (_, i) => {
  const d = new Date(now);
  d.setHours(i, 0, 0, 0);
  const price = Math.round(25 + 15 * Math.sin((i / 24) * Math.PI * 2 + 0.7) + (i % 3 === 0 ? 6 : 0));
  return { time: hhmm(d), price };
});

const demoDevices = [
  { id: "SP-00124", site: "Nordfyn Biogas", status: "Online", csq: 19, ip: "10.16.3.24", last: "" },
  { id: "SP-00131", site: "Korskro Biogas", status: "Online", csq: 22, ip: "10.19.8.77", last: "" },
  { id: "SP-00098", site: "Holbækhave Varme", status: "Offline", csq: 0, ip: "-", last: "-" },
  { id: "SP-00105", site: "Støvring Vand", status: "Online", csq: 16, ip: "10.15.0.55", last: "" },
].map((d) => ({ ...d, last: `${Math.floor(Math.random() * 5)} min` }));

// --- Mock auth -------------------------------------------------------
const mockUser = { email: "demo@nordicsro.dk", name: "Demo User" };

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [rows, setRows] = useState(demoDevices);

  // Derived stats
  const stats = useMemo(() => {
    const online = rows.filter((r) => r.status === "Online").length;
    const offline = rows.length - online;
    const avgCSQ = Math.round(rows.reduce((a, b) => a + b.csq, 0) / rows.length);
    return { total: rows.length, online, offline, avgCSQ };
  }, [rows]);

  function handleLogin(e) {
    e.preventDefault();
    if (email && password) setUser(mockUser);
  }

  function handleLogout() {
    setUser(null);
    setEmail("");
    setPassword("");
  }

  function shuffleData() {
    setRows((prev) =>
      prev.map((r) =>
        r.status === "Online"
          ? { ...r, csq: Math.max(8, Math.min(31, r.csq + (Math.random() > 0.5 ? 1 : -1))) }
          : r
      )
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold leading-tight sm:text-2xl">
                SmartPuls Portal – Demo
              </h1>
              <p className="text-sm text-slate-500">
                Demo-dashboard med login, KPI’er, faner og graf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Badge variant="secondary" className="hidden sm:inline-flex">
                  {user.email}
                </Badge>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" /> Log ud
                </Button>
              </>
            ) : (
              <Button
                onClick={() =>
                  document.getElementById("login-form")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <LogIn className="mr-2 h-4 w-4" /> Log ind
              </Button>
            )}
          </div>
        </header>

        {/* Auth gate */}
        <AnimatePresence initial={false} mode="wait">
          {!user ? (
            <motion.section
              key="login"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="mx-auto max-w-md border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Log ind</CardTitle>
                </CardHeader>
                <CardContent>
                  <form id="login-form" className="space-y-4" onSubmit={handleLogin}>
                    <div className="grid gap-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="demo@nordicsro.dk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Adgangskode</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-xs text-slate-500">
                        Brug vilkårlig e-mail & kode for demo
                      </div>
                      <Button type="submit" className="rounded-2xl">
                        Fortsæt
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.section>
          ) : (
            <motion.section
              key="app"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {/* Stats row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KPI icon={<Database className="h-4 w-4" />} label="Enheder" value={stats.total} sub="i alt" />
                <KPI icon={<SignalHigh className="h-4 w-4" />} label="Online" value={stats.online} sub={`${stats.offline} offline`} />
                <KPI icon={<Clock3 className="h-4 w-4" />} label="Seneste sync" value="< 5 min" sub="gennemsnit" />
                <KPI icon={<SignalHigh className="h-4 w-4" />} label="Gns. signal" value={`${stats.avgCSQ}`} sub="CSQ" />
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overblik</TabsTrigger>
                  <TabsTrigger value="devices">Enheder</TabsTrigger>
                  <TabsTrigger value="prices">Spotpriser</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-4">
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <Card className="col-span-2">
                      <CardHeader>
                        <CardTitle>Spotpris – i dag (DK1)</CardTitle>
                      </CardHeader>
                      <CardContent className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={demoSpot}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis unit=" øre" />
                            <Tooltip formatter={(v) => `${v} øre/kWh`} labelFormatter={(l) => `Kl. ${l}`} />
                            <Line type="monotone" dataKey="price" dot={false} strokeWidth={2} />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Hurtige handlinger</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button onClick={shuffleData} className="w-full">
                          <RefreshCw className="mr-2 h-4 w-4" /> Opdater data
                        </Button>
                        <Button variant="outline" className="w-full">Eksporter CSV</Button>
                        <Button variant="outline" className="w-full">Tilføj enhed</Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="devices" className="mt-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle>Enheder</CardTitle>
                      <div className="flex gap-2">
                        <Input placeholder="Søg…" className="w-40" />
                        <Button variant="outline" onClick={shuffleData}>
                          <RefreshCw className="mr-2 h-4 w-4" /> Opdater
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead>
                            <tr className="border-b text-left text-slate-500">
                              <th className="py-2 pr-4">Enhed</th>
                              <th className="py-2 pr-4">Site</th>
                              <th className="py-2 pr-4">Status</th>
                              <th className="py-2 pr-4">CSQ</th>
                              <th className="py-2 pr-4">IP</th>
                              <th className="py-2 pr-4">Sidst set</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((r) => (
                              <tr key={r.id} className="border-b last:border-none">
                                <td className="py-2 pr-4 font-medium">{r.id}</td>
                                <td className="py-2 pr-4">{r.site}</td>
                                <td className="py-2 pr-4">
                                  <span
                                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                                      r.status === "Online"
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-rose-50 text-rose-700"
                                    }`}
                                  >
                                    ● {r.status}
                                  </span>
                                </td>
                                <td className="py-2 pr-4">{r.csq || "-"}</td>
                                <td className="py-2 pr-4">{r.ip}</td>
                                <td className="py-2 pr-4">{r.last}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="prices" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Spotpris – time for time</CardTitle>
                    </CardHeader>
                    <CardContent className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={demoSpot}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" />
                          <YAxis unit=" øre" />
                          <Tooltip formatter={(v) => `${v} øre/kWh`} labelFormatter={(l) => `Kl. ${l}`} />
                          <Line type="monotone" dataKey="price" dot={false} strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-slate-500">
          Bygget som demo i React + Tailwind + Recharts. Ingen eksterne API-kald.
        </footer>
      </div>
    </div>
  );
}

function KPI({ icon, label, value, sub }) {
  return (
    <Card className="shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white shadow">
          {icon}
        </div>
        <div>
          <div className="text-xs text-slate-500">{label}</div>
          <div className="text-xl font-semibold leading-tight">{value}</div>
          <div className="text-xs text-slate-400">{sub}</div>
        </div>
      </CardContent>
    </Card>
  );
}
