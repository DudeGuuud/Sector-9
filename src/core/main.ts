import * as THREE from 'three';
import { createRenderer } from './renderer';
import { createInputManager } from './input';
import { LabGenerator } from '../worldgen/labGenerator';
import { PlayerController } from '../gameplay/playerController';
import { MissionStateMachine, MissionDefinition } from '../gameplay/narrative/missionStateMachine';
import { TriggerSystem } from '../gameplay/narrative/triggerSystem';
import { DialogueUI } from '../gameplay/narrative/dialogueUI';
import { SCPRegistry } from '../gameplay/scp/scpRegistry';
import type { SCPBehaviorConfig } from '../gameplay/scp/scpBase';
import mission from '../assets/lore/mission_01.json' assert { type: 'json' };
import scpBehavior from '../assets/behaviors/scp_173.json' assert { type: 'json' };

// Entry point that wires up scene, procedural generator, and gameplay loop.
const canvas = document.getElementById('app') as HTMLCanvasElement | null;
if (!canvas) {
  throw new Error('Canvas element with id \"app\" not found.');
}

const renderer = createRenderer(canvas);
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.05);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.8, 5);

const clock = new THREE.Clock();
const input = createInputManager();
const dialogueUI = new DialogueUI(document.body);

const triggerSystem = new TriggerSystem();
const missionSystem = new MissionStateMachine(triggerSystem.events, dialogueUI, mission as MissionDefinition);
const scpRegistry = new SCPRegistry(scene, triggerSystem.events);
scpRegistry.registerBehavior(scpBehavior as SCPBehaviorConfig);
missionSystem.start();

const labGenerator = new LabGenerator({ seed: 42, density: 0.6 });
const layout = labGenerator.buildScene(scene);
triggerSystem.setRooms(layout);

const player = new PlayerController(camera, input, triggerSystem.events);
scene.add(player.getMesh());

// Default lights and atmosphere
const hemi = new THREE.HemisphereLight(0x808080, 0x202020, 0.5);
scene.add(hemi);

const alarmLight = new THREE.PointLight(0xff0000, 1, 30);
alarmLight.position.set(0, 4, 0);
scene.add(alarmLight);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  const delta = clock.getDelta();
  player.update(delta);
  scpRegistry.update(delta, { player: player.getMesh(), events: triggerSystem.events });
  triggerSystem.update(player.getMesh());
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();
