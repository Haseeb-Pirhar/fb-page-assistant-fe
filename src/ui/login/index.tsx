import { LoginForm } from "@/component/login/LoginForm";

export default function LoginScreen() {
  return (
    <main className="mx-auto mt-32 max-w-sm space-y-4 p-4">
      <h1 className="text-2xl font-semibold">Beauty &amp; Care Assistant</h1>
      <LoginForm />
    </main>
  );
}
