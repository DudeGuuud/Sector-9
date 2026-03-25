import * as THREE from 'three';
import type { EventEmitter } from 'events';
import type { InputState } from '../core/input';

const PLAYER_HEIGHT = 1.8;

export class PlayerController {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly mesh: THREE.Object3D;
  private readonly input: InputState;
  private readonly events: EventEmitter;
  private velocity: THREE.Vector3 = new THREE.Vector3();

  constructor(camera: THREE.PerspectiveCamera, input: InputState, events: EventEmitter) {
    this.camera = camera;
    this.input = input;
    this.events = events;
    this.mesh = new THREE.Object3D();
    this.mesh.position.set(0, PLAYER_HEIGHT, 0);
    this.mesh.add(this.camera);
  }

  getMesh(): THREE.Object3D {
    return this.mesh;
  }

  update(delta: number): void {
    const speed = (this.input.sprint ? 4.5 : 2.5) * delta;
    this.velocity.set(
      this.input.right * speed,
      0,
      this.input.forward * speed
    );

    this.mesh.translateX(this.velocity.x);
    this.mesh.translateZ(this.velocity.z);
    this.events.emit('player_move', { position: this.mesh.position.clone() });
  }
}
