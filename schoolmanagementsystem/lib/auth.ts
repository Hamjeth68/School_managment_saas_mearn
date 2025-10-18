import type { User, UserRole, LoginCredentials, RegisterData } from "@/types/auth"

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@school.edu",
    name: "John Administrator",
    role: "admin",
    schoolId: "school-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    email: "teacher@school.edu",
    name: "Sarah Teacher",
    role: "teacher",
    schoolId: "school-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    email: "student@school.edu",
    name: "Mike Student",
    role: "student",
    schoolId: "school-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    email: "parent@school.edu",
    name: "Lisa Parent",
    role: "parent",
    schoolId: "school-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export async function login(credentials: LoginCredentials): Promise<User | null> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = mockUsers.find((u) => u.email === credentials.email)
  if (user && credentials.password === "password") {
    return user
  }
  return null
}

export async function register(data: RegisterData): Promise<User | null> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const newUser: User = {
    id: Date.now().toString(),
    email: data.email,
    name: data.name,
    role: data.role,
    schoolId: data.schoolId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  mockUsers.push(newUser)
  return newUser
}

export function getRolePermissions(role: UserRole) {
  const permissions = {
    admin: ["all"],
    teacher: ["students", "classes", "attendance", "assignments", "exams", "messaging"],
    student: ["profile", "assignments", "exams", "attendance", "messaging"],
    parent: ["children", "attendance", "assignments", "exams", "messaging", "fees"],
  }

  return permissions[role] || []
}

export function hasPermission(userRole: UserRole, requiredPermission: string): boolean {
  const permissions = getRolePermissions(userRole)
  return permissions.includes("all") || permissions.includes(requiredPermission)
}

import { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub || "";
        session.user.role = token.role || "user";
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role || "user";
      }
      return token;
    },
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  debug: process.env.NODE_ENV === "development",
};

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }

  interface User {
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
  }
}
