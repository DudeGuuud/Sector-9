import * as THREE from 'three';
import type { EventEmitter } from 'events';
import { SCPBase, SCPBehaviorConfig, SCPUpdateContext } from './scpBase';
import { SCPChaser } from './scpChaser';

export type SCPFactory = (config: SCPBehaviorConfig) => SCPBase;

const defaultFactories: Record<string, SCPFactory> = {
  chaser: (config) => new SCPChaser(config)
};

export class SCPRegistry {
  private readonly scene: THREE.Scene;
  private readonly events: EventEmitter;
  private readonly behaviors = new Map<string, SCPBehaviorConfig>();
  private readonly activeEntities = new Map<string, SCPBase>();

  constructor(scene: THREE.Scene, events: EventEmitter) {
    this.scene = scene;
    this.events = events;
    this.events.on('spawn_entity', this.spawnById);
  }

  registerBehavior(config: SCPBehaviorConfig): void {
    this.behaviors.set(config.id, config);
  }

  update(delta: number, context: SCPUpdateContext): void {
    this.activeEntities.forEach(entity => entity.update(delta, context));
  }

  private spawnById = async (id: string): Promise<void> => {
    const config = this.behaviors.get(id);
    if (!config) return;

    const factory = defaultFactories[config.behavior.type];
    if (!factory) return;

    let entity = this.activeEntities.get(id);
    if (!entity) {
      entity = factory(config);
      await entity.load();
      this.scene.add(entity.getObject3D());
      this.activeEntities.set(id, entity);
    }
  };
}
