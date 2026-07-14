"use client";

import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Mail, ArrowRight, ShieldCheck, GraduationCap, Store, Loader2 } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DEMO_ACCOUNTS = [
  { email: "ani@umkmai.id", name: "Bu Ani", role: "Peserta UMKM", desc: "Sambal Tradisional Bu Ani", icon: Store, color: "bg-amber-100 text-amber-700" },
  { email: "budi@umkmai.id", name: "Pak Budi", role: "Peserta UMKM", desc: "Kerajinan Bambu Budi", icon: Store, color: "bg-blue-100 text-blue-700" },
  { email: "mentor@umkmai.id", name: "Rizki Pratama", role: "Mentor", desc: "Pendamping UMKM desa", icon: GraduationCap, color: "bg-green-100 text-green-700" },
  { email: "admin@umkmai.id", name: "Dewi Anjani", role: "Admin", desc: "Pengelola program", icon: ShieldCheck, color: "bg-primary/10 text-primary" },
];

export function LoginView() {
  const { login, setView } = useApp();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const doLogin = async (em: string) => {
    if (!em) {
      toast.error("Masukkan email terlebih dahulu");
      return;
    }
    setLoading(true);
    try {
      const res = await api.login(em);
      login(res.user);
      toast.success(`Selamat datang, ${res.user.name}!`);
      if (res.user.role === "peserta") setView("dashboard");
      else setView("admin");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal masuk");
    } finally {
      setLoading(false);
    }
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    void doLogin(email);
  };

  const quickLogin = (em: string) => {
    setEmail(em);
    void doLogin(em);
  };

  return (
    <div className="relative overflow-hidden bg-brand-gradient-soft py-12 sm:py-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-10 size-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div className="absolute right-0 bottom-10 size-80 rounded-full bg-green-300/30 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        {/* Left: branding */}
        <div className="flex flex-col gap-5">
          <Badge className="w-fit gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-primary backdrop-blur">
            <Sparkles className="size-3.5" /> Masuk ke Akun Anda
          </Badge>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
            Lanjutkan Perjalanan
            <span className="block text-brand-gradient">Digital UMKM Anda</span>
          </h1>
          <p className="text-muted-foreground">
            Masuk untuk mengakses dashboard pribadi, melanjutkan pembelajaran, dan mengikuti
            challenge mingguan bersama mentor.
          </p>

          <div className="rounded-2xl border border-border/60 bg-white/60 p-5 backdrop-blur">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Akun Demo (Klik untuk Masuk)
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((a) => (
                <button
                  key={a.email}
                  onClick={() => quickLogin(a.email)}
                  className="group flex items-center gap-3 rounded-xl border border-border/60 bg-white p-3 text-left transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className={cn("flex size-9 items-center justify-center rounded-lg", a.color)}>
                    <a.icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{a.name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{a.role}</div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: login form */}
        <Card className="border-border/60 shadow-xl">
          <CardHeader>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-gradient shadow-md">
              <Mail className="size-6 text-white" />
            </div>
            <CardTitle className="mt-2 font-display text-2xl">Masuk dengan Email</CardTitle>
            <CardDescription>
              Untuk prototype ini, cukup masukkan email akun demo di samping.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ani@umkmai.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="pw">Password</Label>
                <Input id="pw" type="password" placeholder="••••••••" defaultValue="demo123" className="h-11" />
                <p className="text-xs text-muted-foreground">
                  Prototype: password apa pun diterima.
                </p>
              </div>
              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="mt-2 bg-brand-gradient text-white shadow-lg shadow-primary/25 hover:opacity-90"
              >
                {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                {loading ? "Memproses..." : "Masuk Sekarang"}
              </Button>
            </form>
            <div className="mt-5 flex items-center justify-between text-xs">
              <button onClick={() => setView("landing")} className="text-muted-foreground hover:text-primary">
                ← Kembali ke beranda
              </button>
              <button onClick={() => setView("learning")} className="font-medium text-primary hover:underline">
                Belajar tanpa login →
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
