import * as THREE from 'three';
import type { EventEmitter } from 'events';

export interface SCPBehaviorConfig {
  id: string;
  model: string;
  behavior: {
    type: string;
    speed?: number;
    attackRange?: number;
  };
  triggers: Array<{ event: string; action: string }>;
}

export interface SCPUpdateContext {
  player: THREE.Object3D;
  events: EventEmitter;
}

export abstract class SCPBase {
  public readonly id: string;
  protected readonly config: SCPBehaviorConfig;
  protected object: THREE.Object3D = new THREE.Object3D();

  constructor(config: SCPBehaviorConfig) {
    this.config = config;
    this.id = config.id;
  }

  getObject3D(): THREE.Object3D {
    return this.object;
  }

  async load(): Promise<void> {
    // Placeholder: integrate GLTF loading hook here.
    this.object = new THREE.Mesh(
      new THREE.BoxGeometry(1, 2, 1),
      new THREE.MeshStandardMaterial({ color: 0x996666 })
    );
    this.object.position.set(0, 1, 0);
  }

  abstract update(delta: number, context: SCPUpdateContext): void;
}
