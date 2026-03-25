import * as THREE from 'three';
import { GrammarRules } from './grammarRules';

export type GrammarGroup = THREE.Group & {
  userData: {
    size?: THREE.Vector3;
  };
};

interface GrammarContext {
  type: string;
  size: THREE.Vector3;
}

const rules = new GrammarRules();

const stepHandlers: Record<string, (group: GrammarGroup, context?: GrammarContext) => void> = {
  'add:floor': (group) => {
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.2, 1),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a })
    );
    floor.scale.set(group.userData.size.x, 1, group.userData.size.z);
    floor.position.y = -group.userData.size.y / 2;
    floor.receiveShadow = true;
    group.add(floor);
  },
  'add:walls': (group) => {
    const { size } = group.userData;
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x3c3c3c });
    const wallGeometry = new THREE.BoxGeometry(size.x, size.y, 0.3);
    const front = new THREE.Mesh(wallGeometry, wallMaterial);
    const back = front.clone();
    front.position.z = size.z / 2;
    back.position.z = -size.z / 2;
    group.add(front, back);

    const sideGeometry = new THREE.BoxGeometry(0.3, size.y, size.z);
    const left = new THREE.Mesh(sideGeometry, wallMaterial);
    const right = left.clone();
    left.position.x = -size.x / 2;
    right.position.x = size.x / 2;
    group.add(left, right);
  },
  'cut:doorway': (group) => {
    const doorway = new THREE.Mesh(
      new THREE.BoxGeometry(2, 3, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x111111 })
    );
    doorway.position.set(0, -group.userData.size.y / 2 + 1.5, group.userData.size.z / 2 + 0.1);
    group.add(doorway);
  },
  'add:ceiling': (group) => {
    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(group.userData.size.x, 0.2, group.userData.size.z),
      new THREE.MeshStandardMaterial({ color: 0x1b1b1b })
    );
    ceiling.position.y = group.userData.size.y / 2;
    ceiling.receiveShadow = true;
    group.add(ceiling);
  },
  '<Pipes>': (group) => {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, group.userData.size.x, 8),
      new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.5 })
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, group.userData.size.y / 2 - 0.5, -group.userData.size.z / 2 + 1);
    group.add(pipe);
  },
  '<Lights>': (group) => {
    const light = new THREE.PointLight(0xff3333, 0.6, 12);
    light.position.set(0, group.userData.size.y / 2 - 0.2, 0);
    group.add(light);
  },
  '<Panels>': (group) => {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 2),
      new THREE.MeshStandardMaterial({ color: 0x0f0f0f })
    );
    panel.position.set(0, 1, group.userData.size.z / 2 - 0.01);
    group.add(panel);
  }
};

export function applyShapeGrammar(group: GrammarGroup, symbol: string, context?: GrammarContext): void {
  if (!group.userData.size && context?.size) {
    group.userData.size = context.size.clone();
  }
  const expansions = rules.expand(symbol);
  expansions.forEach(sequence => {
    sequence.forEach(step => {
      const handler = stepHandlers[step];
      if (handler) {
        handler(group, context);
      } else if (step.startsWith('<')) {
        applyShapeGrammar(group, step, context);
      }
    });
  });
}
