"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { contentIdeaSchema } from "@/lib/validation";
import { signOut } from "@/auth";
import { getCurrentUserOrRedirect } from "@/lib/current-user";

export async function logout() {
  await signOut({
    redirectTo: "/signin",
  });
}

export type CreateIdeaState = {
  errors?: {
    title?: string[];
    platform?: string[];
    status?: string[];
    scheduledDate?: string[];
    notes?: string[];
    _form?: string[];
  };
  values?: {
    title?: string;
    platform?: string;
    status?: string;
    scheduledDate?: string;
    notes?: string;
  };
};

export async function createIdea(
  prevState: CreateIdeaState,
  formData: FormData,
): Promise<CreateIdeaState> {
  const rawData = {
    title: formData.get("title"),
    platform: formData.get("platform"),
    status: formData.get("status"),
    scheduledDate: formData.get("scheduledDate"),
    notes: formData.get("notes"),
  };

  const result = contentIdeaSchema.safeParse(rawData);

  if (!result.success) {
    const flattened = result.error.flatten();

    return {
      errors: {
        title: flattened.fieldErrors.title,
        platform: flattened.fieldErrors.platform,
        status: flattened.fieldErrors.status,
        scheduledDate: flattened.fieldErrors.scheduledDate,
        notes: flattened.fieldErrors.notes,
      },
      values: {
        title: String(rawData.title ?? ""),
        platform: String(rawData.platform ?? ""),
        status: String(rawData.status ?? ""),
        scheduledDate: String(rawData.scheduledDate ?? ""),
        notes: String(rawData.notes ?? ""),
      },
    };
  }

  const data = result.data;

const currentUser = await getCurrentUserOrRedirect();

  try {
    await prisma.contentIdea.create({
      data: {
        title: data.title,
        platform: data.platform,
        status: data.status,
        scheduledDate: data.scheduledDate ? new Date(data.scheduledDate) : null,
        notes: data.notes ?? null,
        userId: currentUser.id,
      },
    });
  } catch {
    return {
      errors: {
        _form: ["Something went wrong while saving your idea."],
      },
      values: {
        title: data.title,
        platform: data.platform,
        status: data.status,
        scheduledDate: data.scheduledDate ?? "",
        notes: data.notes ?? "",
      },
    };
  }

  redirect("/ideas?success=created");
}
