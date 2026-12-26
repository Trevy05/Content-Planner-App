import SignInForm from "./SignInForm";
import { redirectIfAuthenticated } from "@/lib/redirect-if-authenticated";

export default async function SignInPage() {
  await redirectIfAuthenticated();

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Sign In</h1>

      <SignInForm />
    </main>
  );
}
