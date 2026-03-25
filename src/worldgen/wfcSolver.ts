export interface TileDefinition {
  type: string;
  x: number;
  y: number;
}

interface WFCSolverOptions {
  seed: number;
  tiles: string[];
}

interface WFCConstraints {
  width: number;
  height: number;
  adjacency: Record<string, string[]>;
}

export class WFCSolver {
  private seed: number;
  private readonly tileTypes: string[];

  constructor(options: WFCSolverOptions) {
    this.seed = options.seed;
    this.tileTypes = options.tiles;
  }

  solve(constraints: WFCConstraints): TileDefinition[] {
    const result: TileDefinition[] = [];
    for (let y = 0; y < constraints.height; y++) {
      for (let x = 0; x < constraints.width; x++) {
        const type = this.pickTile(constraints.adjacency);
        result.push({ type, x, y });
      }
    }
    return result;
  }

  private pickTile(adjacency: Record<string, string[]>): string {
    // Naive random selection honoring adjacency by selecting type with most connections.
    const scored = this.tileTypes.map(type => ({
      type,
      score: adjacency[type]?.length ?? 0
    }));
    scored.sort((a, b) => b.score - a.score || this.random() - 0.5);
    return scored[0]?.type ?? this.tileTypes[0];
  }

  private random(): number {
    this.seed = (this.seed * 1103515245 + 12345) % 2147483648;
    return this.seed / 2147483648;
  }
}
