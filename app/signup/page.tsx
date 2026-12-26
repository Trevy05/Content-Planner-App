import SignUpForm from "./SignUpForm";
import { redirectIfAuthenticated } from "@/lib/redirect-if-authenticated";

export default async function SignUpPage() {
await redirectIfAuthenticated();
  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Sign Up</h1>

      <SignUpForm />
    </main>
  );
}
