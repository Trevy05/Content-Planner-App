"use client";

import { useActionState } from "react";
import { createIdea } from "../actions";
import type { CreateIdeaState } from "../actions";
import ContentIdeaForm from "../ContentIdeaForm";

const initialState: CreateIdeaState = {
  errors: {},
  values: {
    title: "",
    platform: "",
    status: "IDEA",
    scheduledDate: "",
    notes: "",
  },
};

export default function NewIdeaPage() {
  const [state, formAction, isPending] = useActionState(
    createIdea,
    initialState,
  );

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold">New Content Idea</h1>
      <p className="text-sm text-gray-500 mt-2">
        Add a new idea to your content planner.
      </p>

      <ContentIdeaForm
        state={state}
        formAction={formAction}
        isPending={isPending}
        submitLabel="Save Idea"
        pendingLabel="Saving..."
      />
    </main>
  );
}
