"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export type SignInState = {
  error?: string;
  values?: {
    email?: string;
  };
};

export async function authenticate(
  prevState: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const email = formData.get("email");

  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/ideas",
    });

    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return {
            error: "Invalid email or password.",
            values: {
              email: typeof email === "string" ? email : "",
            },
          };
        default:
          return {
            error: "Something went wrong. Please try again.",
            values: {
              email: typeof email === "string" ? email : "",
            },
          };
      }
    }

    throw error;
  }
}
