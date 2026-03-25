import * as THREE from 'three';
import { SCPBase, SCPBehaviorConfig, SCPUpdateContext } from './scpBase';

export class SCPChaser extends SCPBase {
  private readonly speed: number;
  private readonly attackRange: number;

  constructor(config: SCPBehaviorConfig) {
    super(config);
    this.speed = config.behavior.speed ?? 4;
    this.attackRange = config.behavior.attackRange ?? 2;
  }

  update(delta: number, context: SCPUpdateContext): void {
    const targetPosition = context.player.position.clone();
    const direction = new THREE.Vector3().subVectors(targetPosition, this.object.position);
    const distance = direction.length();

    if (distance <= this.attackRange) {
      context.events.emit('player_attacked', { source: this.id });
      return;
    }

    direction.normalize();
    this.object.position.addScaledVector(direction, this.speed * delta);
    this.object.lookAt(targetPosition);
  }
}
