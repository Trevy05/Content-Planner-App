"use client";

import { useActionState } from "react";
import { updateIdea, deleteIdea, type UpdateIdeaState } from "./actions";
import ContentIdeaForm from "@/app/(dashboard)/ideas/ContentIdeaForm";

type EditIdeaFormProps = {
  idea: {
    id: number;
    title: string;
    platform: string;
    status: string;
    scheduledDate: string;
    notes: string;
  };
};

export default function EditIdeaForm({ idea }: EditIdeaFormProps) {
  const initialState: UpdateIdeaState = {
    errors: {},
    values: {
      title: idea.title,
      platform: idea.platform,
      status: idea.status,
      scheduledDate: idea.scheduledDate,
      notes: idea.notes,
    },
  };

  const updateIdeaWithId = updateIdea.bind(null, idea.id);
  const deleteIdeaWithId = deleteIdea.bind(null, idea.id);

  const [state, formAction, isPending] = useActionState(
    updateIdeaWithId,
    initialState,
  );

  return (
    <ContentIdeaForm
      state={state}
      formAction={formAction}
      isPending={isPending}
      submitLabel="Update Idea"
      pendingLabel="Saving..."
      deleteAction={deleteIdeaWithId}
    />
  );
}
