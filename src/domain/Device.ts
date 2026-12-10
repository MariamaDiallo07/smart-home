export abstract class Device {
  private readonly name: string;

  constructor(name: string) {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  abstract secure(): void;

  abstract getStatus(): string;
}