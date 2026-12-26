"use client";

import { useActionState } from "react";
import { updateProfile, type SettingsState } from "./actions";

const initialState: SettingsState = {};

type SettingsFormProps = {
  initialName: string;
};

export default function SettingsForm({ initialName }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfile,
    initialState,
  );
  return (
    <form action={formAction}>
      {state.errors?._form ? (
        <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {state.errors._form.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      ) : null}

      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={initialName}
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

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-black text-white rounded px-4 py-2 disabled:opacity-50"
      >
        {isPending ? "Updating Name..." : "Update Name"}
      </button>
    </form>
  );
}
