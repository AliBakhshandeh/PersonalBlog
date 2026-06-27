"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { getCurrentUser, login, logout, register } from "@/services/auth";

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUser,
  });
}

export function useLoginMutation() {
  return useMutation({
    mutationFn: login,
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: register,
  });
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: logout,
  });
}

