"use server";

import { redirect } from "next/navigation";
import { signUpSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export type SignUpState = {
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
    _form?: string[];
  };
  values?: {
    name?: string;
    email?: string;
  };
};

export async function createUser(
  prevState: SignUpState,
  formData: FormData,
): Promise<SignUpState> {
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const safeValues = {
    name: typeof rawData.name === "string" ? rawData.name : "",
    email: typeof rawData.email === "string" ? rawData.email : "",
  };

  const validatedFields = signUpSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const flattened = validatedFields.error.flatten();

    return {
      errors: {
        name: flattened.fieldErrors.name,
        email: flattened.fieldErrors.email,
        password: flattened.fieldErrors.password,
      },
      values: safeValues,
    };
  }

  const data = validatedFields.data;

  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    return {
      errors: {
        _form: ["Email is already in use."],
      },
      values: {
        name: data.name ?? "",
        email: data.email,
      },
    };
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  try {
    await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });
  } catch {
    return {
      errors: {
        _form: ["Something went wrong while creating your account."],
      },
      values: {
        name: data.name ?? "",
        email: data.email,
      },
    };
  }

  redirect("/signin");
}
