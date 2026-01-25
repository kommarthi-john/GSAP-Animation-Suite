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

    await db.insert(products).values([
      {
        name: "Bambu Lab X1-Carbon",
        description: "The ultimate 3D printer for professionals. AI-powered, high-speed, and multi-color capable.",
        price: 119900,
        category: "Printers",
        image: "/images/hero.png", // Reuse hero for now or use a placeholder
        features: ["Multi-Color Printing", "AI Failure Detection", "Lidar Assisted Leveling"]
      },
      {
        name: "Bambu Lab P1S",
        description: "High-performance CoreXY 3D printer. Enclosed chamber for high-temp materials.",
        price: 69900,
        category: "Printers",
        image: "https://placehold.co/600x400/1a1a1a/ffffff?text=P1S", // Placeholder
        features: ["CoreXY Speed", "Enclosed Chamber", "Direct Drive Extruder"]
      },
      {
        name: "PLA Basic Filament - Black",
        description: "High quality PLA filament for everyday printing. 1kg Spool.",
        price: 2499,
        category: "Filament",
        image: "https://placehold.co/600x400/1a1a1a/ffffff?text=PLA+Black",
        features: ["Easy to Print", "Biodegradable", "High Strength"]
      },
      {
        name: "Textured PEI Plate",
        description: "Double-sided textured PEI powder-coated spring steel sheet.",
        price: 3500,
        category: "Accessories",
        image: "https://placehold.co/600x400/1a1a1a/ffffff?text=PEI+Plate",
        features: ["Excellent Adhesion", "Easy Removal", "Durable"]
      }
    ]);
  }
}

export const storage = new DatabaseStorage();
