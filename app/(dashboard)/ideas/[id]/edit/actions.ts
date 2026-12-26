"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { contentIdeaSchema } from "@/lib/validation";
import { auth } from "@/auth";
import { getCurrentUserOrRedirect } from "@/lib/current-user";

export type UpdateIdeaState = {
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

export async function updateIdea(
  id: number,
  prevState: UpdateIdeaState,
  formData: FormData,
): Promise<UpdateIdeaState> {
  const rawData = {
    title: formData.get("title"),
    platform: formData.get("platform"),
    status: formData.get("status"),
    scheduledDate: formData.get("scheduledDate"),
    notes: formData.get("notes"),
  };

  const result = contentIdeaSchema.safeParse(rawData);

  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);

    return {
      errors: {
        title: fieldErrors.title,
        platform: fieldErrors.platform,
        status: fieldErrors.status,
        scheduledDate: fieldErrors.scheduledDate,
        notes: fieldErrors.notes,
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

  const existingIdea = await prisma.contentIdea.findFirst({
    where: {
      id,
      userId: currentUser.id,
    },
  });

  if (!existingIdea) {
    return {
      errors: {
        _form: ["Idea not found or you do not have access to it."],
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

  try {
    await prisma.contentIdea.update({
      where: {
        id,
      },
      data: {
        title: data.title,
        platform: data.platform,
        status: data.status,
        scheduledDate: data.scheduledDate ? new Date(data.scheduledDate) : null,
        notes: data.notes ?? null,
      },
    });
  } catch {
    return {
      errors: {
        _form: ["Something went wrong while updating your idea."],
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

  redirect("/ideas?success=updated");
}

export async function deleteIdea(id: number) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/signin");
  }

  const currentUser = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!currentUser) {
    redirect("/signin");
  }

  const existingIdea = await prisma.contentIdea.findFirst({
    where: {
      id,
      userId: currentUser.id,
    },
  });

  if (!existingIdea) {
    throw new Error("Idea not found or access denied");
  }

  try {
    await prisma.contentIdea.delete({
      where: { id },
    });
  } catch {
    throw new Error("Failed to delete idea");
  }

  redirect("/ideas?success=deleted");
}
