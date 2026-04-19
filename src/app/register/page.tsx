import { RegisterForm } from "@/components/auth-form";
import { Navbar } from "@/components/navbar";

export default function RegisterPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="flex min-h-[80vh] items-center justify-center px-4">
        <RegisterForm />
      </div>
    </main>
  );
}
