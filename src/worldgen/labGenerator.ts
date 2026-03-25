import * as THREE from 'three';
import { GrammarRules, GeneratedRoom } from './grammarRules';
import { WFCSolver, TileDefinition } from './wfcSolver';
import { perlin2D } from './noise';
import { RoomPrefab } from './roomPrefab';

export interface LabGeneratorParams {
  seed?: number;
  density?: number;
  corridorLength?: [number, number];
  roomTypes?: string[];
}

export class LabGenerator {
  private readonly params: {
    seed: number;
    density: number;
    corridorLength: [number, number];
    roomTypes: string[];
  };
  private readonly ruleEngine: GrammarRules;
  private readonly wfc: WFCSolver;

  constructor(params: LabGeneratorParams = {}) {
    this.params = {
      seed: params.seed ?? 42,
      density: params.density ?? 0.6,
      corridorLength: params.corridorLength ?? [10, 20],
      roomTypes: params.roomTypes ?? ['control', 'containment', 'storage', 'office']
    };

    this.ruleEngine = new GrammarRules(this.params.seed);
    this.wfc = new WFCSolver({
      seed: this.params.seed,
      tiles: [...this.params.roomTypes, 'corridor']
    });
  }

  generateLayout(): GeneratedRoom[] {
    const baseGrid: TileDefinition[] = this.wfc.solve({
      width: 6,
      height: 4,
      adjacency: this.ruleEngine.getAdjacencyMatrix()
    });

    return baseGrid
      .filter(tile => perlin2D(tile.x, tile.y, this.params.seed) < this.params.density)
      .map(tile => ({
        type: tile.type,
        position: {
          x: tile.x * 25,
          z: tile.y * 25
        },
        size: this.ruleEngine.resolveSize(tile.type)
      }));
  }

  buildScene(scene: THREE.Scene): GeneratedRoom[] {
    const layout = this.generateLayout();
    layout.forEach(roomConfig => {
      const prefab = new RoomPrefab({
        type: roomConfig.type,
        size: roomConfig.size,
        position: roomConfig.position
      });
      scene.add(prefab.build());
    });
    this.ruleEngine.spawnCorridors(scene, layout);
    return layout;
  }
}
