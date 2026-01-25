import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";

type CreateOrderInput = z.infer<typeof insertOrderSchema>;

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (orderData: CreateOrderInput) => {
      const validated = insertOrderSchema.parse(orderData);
      
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create order");
      }
      
      // Note: The schema response type in routes might be generic, 
      // but we expect the created order object or similar success payload
      return await res.json(); 
    },
  });
}
