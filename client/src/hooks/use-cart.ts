import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { nanoid } from "nanoid";
import { useEffect, useState } from "react";
import { insertCartItemSchema } from "@shared/schema";
import { z } from "zod";

const SESSION_KEY = "abs_cart_session";

export function useSessionId() {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = nanoid();
      localStorage.setItem(SESSION_KEY, id);
    }
    setSessionId(id);
  }, []);

  return sessionId;
}

export function useCart() {
  const sessionId = useSessionId();
  
  return useQuery({
    queryKey: [api.cart.list.path, sessionId],
    queryFn: async () => {
      if (!sessionId) return [];
      const url = api.cart.list.path.replace(':sessionId', sessionId);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch cart");
      return api.cart.list.responses[200].parse(await res.json());
    },
    enabled: !!sessionId,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  const sessionId = useSessionId();

  return useMutation({
    mutationFn: async ({ productId, quantity }: { productId: number, quantity: number }) => {
      if (!sessionId) throw new Error("No session ID");
      
      const payload = { productId, quantity, sessionId };
      const validated = insertCartItemSchema.parse(payload);
      
      const res = await fetch(api.cart.add.path, {
        method: api.cart.add.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) throw new Error("Failed to add to cart");
      return api.cart.add.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.cart.list.path, sessionId] });
    },
  });
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  const sessionId = useSessionId();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = api.cart.remove.path.replace(':id', id.toString());
      const res = await fetch(url, { method: api.cart.remove.method });
      if (!res.ok) throw new Error("Failed to remove item");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.cart.list.path, sessionId] });
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();
  const sessionId = useSessionId();

  return useMutation({
    mutationFn: async () => {
      if (!sessionId) return;
      const url = api.cart.clear.path.replace(':sessionId', sessionId);
      const res = await fetch(url, { method: api.cart.clear.method });
      if (!res.ok) throw new Error("Failed to clear cart");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.cart.list.path, sessionId] });
    },
  });
}
