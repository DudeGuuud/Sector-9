import * as THREE from 'three';

const loader = new THREE.TextureLoader();

type MaterialFactory = () => THREE.MeshStandardMaterial;

type RoomMaterialKey = 'control' | 'containment' | 'storage' | 'office';

type MaterialRegistry = Record<RoomMaterialKey, MaterialFactory>;

function loadTexture(path: string, repeatX = 1, repeatY = 1): THREE.Texture {
  const tex = loader.load(path);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

const registry: MaterialRegistry = {
  control: () => new THREE.MeshStandardMaterial({
    map: loadTexture('/textures/metal_panels_diffuse.jpg', 2, 1),
    normalMap: loadTexture('/textures/metal_panels_normal.jpg', 2, 1),
    roughness: 0.4,
    metalness: 0.6
  }),
  containment: () => new THREE.MeshStandardMaterial({
    map: loadTexture('/textures/concrete_floor_diffuse.jpg', 1, 1),
    roughness: 0.8,
    metalness: 0.2
  }),
  storage: () => new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9 }),
  office: () => new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 })
};

export function loadPBRMaterial(type: RoomMaterialKey | string): THREE.MeshStandardMaterial {
  const factory = registry[type as RoomMaterialKey];
  return factory ? factory() : new THREE.MeshStandardMaterial({ color: 0x555555 });
}
