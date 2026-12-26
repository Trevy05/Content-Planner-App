"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createUser, type SignUpState } from "./actions";

const initialState: SignUpState = {};

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(
    createUser,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.errors?._form ? (
        <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {state.errors._form.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      ) : null}

      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Display Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={state.values?.name ?? ""}
          className="w-full border rounded px-3 py-2"
        />
        {state.errors?.name ? (
          <div className="mt-1 text-sm text-red-600">
            {state.errors.name.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={state.values?.email ?? ""}
          className="w-full border rounded px-3 py-2"
        />
        {state.errors?.email ? (
          <div className="mt-1 text-sm text-red-600">
            {state.errors.email.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="w-full border rounded px-3 py-2"
        />
        {state.errors?.password ? (
          <div className="mt-1 text-sm text-red-600">
            {state.errors.password.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-black text-white rounded px-4 py-2 disabled:opacity-50"
      >
        {isPending ? "Creating account..." : "Create account"}
      </button>

      <p className="text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/signin" className="font-medium underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
