import * as THREE from 'three';
import { EventEmitter } from 'events';
import type { GeneratedRoom } from '../../worldgen/grammarRules';

export interface TriggerSystemOptions {
  radius?: number;
}

export class TriggerSystem {
  public readonly events: EventEmitter;
  private rooms: GeneratedRoom[] = [];
  private readonly radius: number;
  private activeRooms = new Set<string>();

  constructor(options: TriggerSystemOptions = {}) {
    this.events = new EventEmitter();
    this.radius = options.radius ?? 5;
  }

  setRooms(rooms: GeneratedRoom[]): void {
    this.rooms = rooms;
  }

  update(player: THREE.Object3D): void {
    this.rooms.forEach(room => {
      const center = new THREE.Vector3(room.position.x, player.position.y, room.position.z);
      const distance = center.distanceTo(player.position);
      const triggerId = `enter_${room.type}`;

      if (distance <= this.radius) {
        if (!this.activeRooms.has(triggerId)) {
          this.events.emit('trigger', triggerId);
          this.activeRooms.add(triggerId);
        }
      } else {
        this.activeRooms.delete(triggerId);
      }
    });
  }
}
