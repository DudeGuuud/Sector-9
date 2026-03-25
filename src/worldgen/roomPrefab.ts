import * as THREE from 'three';
import { applyShapeGrammar, GrammarGroup } from './shapeGrammar';
import { loadPBRMaterial } from '../core/materials';

export interface RoomPrefabConfig {
  type: string;
  size: THREE.Vector3;
  position: { x: number; z: number };
}

export class RoomPrefab {
  private readonly type: string;
  private readonly size: THREE.Vector3;
  private readonly position: { x: number; z: number };

  constructor(config: RoomPrefabConfig) {
    this.type = config.type;
    this.size = config.size;
    this.position = config.position;
  }

  build(): THREE.Group {
    const group = new THREE.Group() as GrammarGroup;
    group.position.set(this.position.x, 0, this.position.z);
    group.userData.size = this.size.clone();

    const shell = new THREE.Mesh(
      new THREE.BoxGeometry(this.size.x, this.size.y, this.size.z),
      loadPBRMaterial(this.type)
    );
    shell.receiveShadow = true;
    shell.castShadow = true;
    group.add(shell);

    applyShapeGrammar(group, '<Room>', { type: this.type, size: this.size.clone() });
    return group;
  }
}
