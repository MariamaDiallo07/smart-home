import { Device } from "./Device";

export class Room {
  private static readonly MAX_DEVICES: number = 5;

  private readonly name: string;
  private devices: Map<string, Device>;

  constructor(name: string) {
    this.name = name;
    this.devices = new Map<string, Device>();
  }

  getName(): string {
    return this.name;
  }

  addDevice(device: Device): void {
    if (this.devices.size >= Room.MAX_DEVICES) {
      throw new Error("A room can hold at most 5 devices");
    }
    if (this.devices.has(device.getName())) {
      throw new Error("This room already has a device with that name");
    }
    this.devices.set(device.getName(), device);
  }

  removeDevice(deviceName: string): void {
    if (!this.devices.delete(deviceName)) {
      throw new Error("Device not found in this room");
    }
  }

  getDevices(): Device[] {
    return Array.from(this.devices.values());
  }
}