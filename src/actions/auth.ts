// src/actions/auth.ts
"use server";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";
import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

export async function registerUser(formData: unknown) {
  // Validate with Zod
  const parsed = registerSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { firstName, lastName, email, password } = parsed.data;

  // Check for existing user
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return {
      success: false,
      errors: { email: ["An account with this email already exists"] },
    };
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 12);

  // Create user
  await prisma.user.create({
    data: { firstName, lastName, email, passwordHash },
  });

  return { success: true };
}

export async function loginUser(formData: unknown) {
  if (
    typeof formData !== "object" ||
    formData === null ||
    !("email" in formData) ||
    !("password" in formData)
  ) {
    return { success: false, error: "Invalid form data" };
  }

  const { email, password } = formData as { email: string; password: string };

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, error: "Invalid email or password" };
        default:
          return { success: false, error: "Something went wrong. Please try again." };
      }
    }
    throw error;
  }
}

export async function logoutUser() {
  await signOut({ redirect: false });
  redirect("/login");
}
