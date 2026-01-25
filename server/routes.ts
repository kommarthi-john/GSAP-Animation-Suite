import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes"; // Ensure this import path is correct based on alias
import { insertOrderSchema, insertCartItemSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed Data
  await storage.seedProducts();

  // Products
  app.get('/api/products', async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get('/api/products/:id', async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  // Cart
  app.get('/api/cart/:sessionId', async (req, res) => {
    const items = await storage.getCartItems(req.params.sessionId);
    res.json(items);
  });

  app.post('/api/cart', async (req, res) => {
    try {
      const data = insertCartItemSchema.parse(req.body);
      const item = await storage.addToCart(data.sessionId, data.productId, data.quantity);
      res.json(item);
    } catch (e) {
      res.status(400).json({ message: "Invalid cart data" });
    }
  });

  app.delete('/api/cart/:id', async (req, res) => {
    await storage.removeFromCart(Number(req.params.id));
    res.status(204).end();
  });

  app.delete('/api/cart/session/:sessionId', async (req, res) => {
    await storage.clearCart(req.params.sessionId);
    res.status(204).end();
  });

  // Orders
  app.post('/api/orders', async (req, res) => {
    try {
      const data = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(data);
      res.status(201).json(order);
    } catch (e) {
      res.status(400).json({ message: "Invalid order data" });
    }
  });

  return httpServer;
}
