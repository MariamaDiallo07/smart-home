
export interface Repository<T> {
  save(name: string, item: T): void;
  findByName(name: string): T;
  exists(name: string): boolean;
  findAll(): T[];
  delete(name: string): void;
}