"use client";

import { Button, Card, Input } from "@/components/ui";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent, demo = false) => {
    e.preventDefault();
    setLoading(true);
    if (demo) {
      await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Demo User", email: "demo@raahioo.com", password: "password123" })
      });
    }
    const response = await signIn("credentials", {
      email: demo ? "demo@raahioo.com" : email,
      password: demo ? "password123" : password,
      redirect: false
    });
    setLoading(false);
    if (response?.error) return toast.error("Invalid credentials");
    toast.success("Login successful");
    router.push("/");
  };

  return (
    <Card className="w-full max-w-md">
      <h1 className="mb-4 text-2xl font-bold">Welcome Back</h1>
      <form className="space-y-3" onSubmit={(e) => submit(e, false)}>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <Button className="w-full" type="submit" loading={loading}>Login</Button>
        <Button className="w-full bg-secondary" type="button" onClick={(e) => submit(e, true)} loading={loading}>Demo Login</Button>
      </form>
      <p className="mt-4 text-sm">No account? <Link className="text-primary" href="/register">Register</Link></p>
    </Card>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    setLoading(false);
    if (!response.ok) return toast.error("Registration failed");
    toast.success("Account created");
    router.push("/login");
  };

  return (
    <Card className="w-full max-w-md">
      <h1 className="mb-4 text-2xl font-bold">Create Account</h1>
      <form className="space-y-3" onSubmit={submit}>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <Button className="w-full" loading={loading}>Register</Button>
      </form>
    </Card>
  );
}
