import type { Repository } from "./Repository";

export class InMemoryRepository<T> implements Repository<T> {
  private items: Map<string, T>;

  constructor() {
    this.items = new Map<string, T>();
  }

  save(name: string, item: T): void {
    this.items.set(name, item);
  }

  findByName(name: string): T {
    const item = this.items.get(name);
    if (item === undefined) {
      throw new Error(name + " not found");
    }
    return item;
  }

  exists(name: string): boolean {
    return this.items.has(name);
  }

  findAll(): T[] {
    return Array.from(this.items.values());
  }

  delete(name: string): void {
    this.items.delete(name);
  }
}