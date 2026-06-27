import { mkdir, readFile, writeFile } from "fs/promises";
import { randomUUID } from "crypto";
import { join } from "path";
import type { PublicUser, StoredUser } from "@/lib/auth/types";

const dataDir = join(process.cwd(), ".data");
const usersPath = join(dataDir, "users.json");

async function readUsers() {
  try {
    const content = await readFile(usersPath, "utf8");
    return JSON.parse(content) as StoredUser[];
  } catch {
    return [] as StoredUser[];
  }
}

async function writeUsers(users: StoredUser[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(usersPath, JSON.stringify(users, null, 2));
}

function adminEmails() {
  return new Set(
    (process.env.BLOG_ADMIN_EMAILS ?? "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function roleForEmail(email: string) {
  return adminEmails().has(email.toLowerCase()) ? "admin" : "user";
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    role: user.role ?? roleForEmail(user.email),
    createdAt: user.createdAt,
  };
}

export async function findUserByEmail(email: string) {
  const users = await readUsers();
  return users.find((user) => user.email === email) ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  mobile: string;
  passwordHash: string;
  passwordSalt: string;
}) {
  const users = await readUsers();
  if (users.some((user) => user.email === input.email)) {
    throw new Error("EMAIL_EXISTS");
  }

  const user: StoredUser = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    mobile: input.mobile,
    passwordHash: input.passwordHash,
    passwordSalt: input.passwordSalt,
    role: roleForEmail(input.email),
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeUsers(users);
  return user;
}
