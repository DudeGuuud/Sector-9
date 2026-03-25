import * as THREE from 'three';

const roomSizes: Record<string, THREE.Vector3> = {
  control: new THREE.Vector3(14, 6, 12),
  containment: new THREE.Vector3(18, 8, 18),
  storage: new THREE.Vector3(10, 5, 10),
  office: new THREE.Vector3(12, 5, 14),
  corridor: new THREE.Vector3(8, 4, 20)
};

// Shape grammar definitions for room detailing.
const grammar: Record<string, string[][]> = {
  '<Room>': [['<Base>', '<Door>', '<Roof>', '<Details>']],
  '<Details>': [['<Pipes>'], ['<Lights>'], ['<Panels>']],
  '<Base>': [['add:floor'], ['add:walls']],
  '<Door>': [['cut:doorway']],
  '<Roof>': [['add:ceiling']]
};

export interface GeneratedRoom {
  type: string;
  size: THREE.Vector3;
  position: { x: number; z: number };
}

export class GrammarRules {
  public readonly seed: number;

  constructor(seed = 42) {
    this.seed = seed;
  }

  getAdjacencyMatrix(): Record<string, string[]> {
    return {
      control: ['corridor', 'office'],
      containment: ['corridor', 'storage'],
      storage: ['corridor', 'containment'],
      office: ['corridor', 'control'],
      corridor: ['control', 'containment', 'storage', 'office', 'corridor']
    };
  }

  resolveSize(type: string): THREE.Vector3 {
    return roomSizes[type]?.clone() ?? roomSizes.corridor.clone();
  }

  // Adds basic corridor meshes between rooms.
  spawnCorridors(scene: THREE.Scene, layout: GeneratedRoom[]): void {
    layout.forEach(room => {
      layout.forEach(target => {
        if (room === target) return;
        if (room.type === 'corridor' || target.type === 'corridor') return;
        if (room.position.z === target.position.z && Math.abs(room.position.x - target.position.x) <= 25) {
          const corridor = this.buildCorridor(room.position, target.position);
          if (corridor) scene.add(corridor);
        }
      });
    });
  }

  private buildCorridor(from: { x: number; z: number }, to: { x: number; z: number }): THREE.Mesh | null {
    const length = Math.abs(from.x - to.x) - 10;
    if (length <= 0) return null;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(length, 4, 4),
      new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
    );
    mesh.position.set((from.x + to.x) / 2, 2, from.z);
    mesh.receiveShadow = true;
    return mesh;
  }

  expand(symbol: string): string[][] {
    return grammar[symbol] ?? [];
  }
}
