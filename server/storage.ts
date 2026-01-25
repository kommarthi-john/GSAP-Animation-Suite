import { db } from "./db";
import { products, cartItems, orders, type Product, type CartItem, type Order, type InsertOrder } from "@shared/schema";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(sessionId: string, productId: number, quantity: number): Promise<CartItem>;
  removeFromCart(id: number): Promise<void>;
  clearCart(sessionId: string): Promise<void>;
  createOrder(order: InsertOrder): Promise<Order>;
  seedProducts(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = await db.select().from(cartItems).where(eq(cartItems.sessionId, sessionId));
    // Drizzle ORM doesn't auto-join in this simple pattern without relations, let's manual join or fetch
    // Actually, let's do a join query for efficiency
    const result = await db.select({
      cartItem: cartItems,
      product: products,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.sessionId, sessionId));

    return result.map(({ cartItem, product }) => ({ ...cartItem, product }));
  }

  async addToCart(sessionId: string, productId: number, quantity: number): Promise<CartItem> {
    // Check if item exists
    const [existing] = await db.select().from(cartItems).where(
      and(
        eq(cartItems.sessionId, sessionId),
        eq(cartItems.productId, productId)
      )
    );

    if (existing) {
      const [updated] = await db.update(cartItems)
        .set({ quantity: existing.quantity + quantity })
        .where(eq(cartItems.id, existing.id))
        .returning();
      return updated;
    }

    const [newItem] = await db.insert(cartItems).values({
      sessionId,
      productId,
      quantity
    }).returning();
    return newItem;
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(sessionId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async seedProducts(): Promise<void> {
    const existing = await this.getProducts();
    if (existing.length > 0) return;

    const toys = [
      "Robot Guardian", "Space Explorer", "Dino Mech", "Crystal Dragon", "Cyber Samurai",
      "Steampunk Owl", "Astro Pug", "Neon Ninja", "Galaxy Whale", "Iron Beetle",
      "Void Specter", "Solar Phoenix", "Lunar Hare", "Plasma Golem", "Quantum Cat",
      "Frost Giant", "Magma Core", "Storm Eagle", "Shadow Stalker", "Light Bringer",
      "Deep Sea Diver", "Mountain Climber", "Desert Nomad", "Jungle Ranger", "Arctic Scout",
      "Time Traveler", "Dream Weaver", "Star Gazer", "Cloud Runner", "Flame Dancer",
      "Wind Walker", "Earth Shaker", "Metal Melter", "Wood Carver", "Water Shaper",
      "Soul Seeker", "Heart Keeper", "Mind Master", "Life Giver", "Death Dealer",
      "War Machine", "Peace Maker", "Truth Teller", "Lie Weaver", "Fate Spinner",
      "Chaos Bringer", "Order Restorer", "Void Walker", "Star Born", "Nova Spark"
    ];

    const productsToInsert = toys.map((name, i) => ({
      name: `3D ${name}`,
      description: `Premium high-detail 3D printed ${name.toLowerCase()} model. Perfect for collectors and enthusiasts.`,
      price: 1500 + (i * 100), // Ranging from 15.00 to 64.00
      category: "3D Toys",
      image: "/images/showcase.png",
      features: ["High Detail", "Premium Material", "Eco-Friendly"]
    }));

    await db.insert(products).values(productsToInsert);
  }
}

export const storage = new DatabaseStorage();
