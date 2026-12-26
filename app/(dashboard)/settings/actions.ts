"use server";
import { getCurrentUserOrRedirect } from "@/lib/current-user";
import { updateProfileSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export type SettingsState = {
  errors?: { name?: string[]; _form?: string[] };
  values?: { name: string };
};

export async function updateProfile(
  previousState: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  const currentUser = await getCurrentUserOrRedirect();

  const rawData = {
    name: formData.get("name"),
  };

  const safeValues = {
    name: typeof rawData.name === "string" ? rawData.name : "",
  };

  const validatedFields = updateProfileSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const flattened = validatedFields.error.flatten();

    return {
      errors: {
        name: flattened.fieldErrors.name,
      },
      values: safeValues,
    };
  }

  const data = validatedFields.data;

  await prisma.user.update({
    where: { id: currentUser.id },
    data: { name: data.name },
  });

  redirect("/settings?success=profile-updated");
}
