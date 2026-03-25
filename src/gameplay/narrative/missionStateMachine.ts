import type { EventEmitter } from 'events';
import type { DialogueUI } from './dialogueUI';

interface MissionAction {
  type: 'dialogue' | 'sound' | 'spawn';
  speaker?: string;
  text?: string;
  src?: string;
  loop?: boolean;
  entityId?: string;
}

interface MissionStep {
  trigger: string;
  actions: MissionAction[];
}

export interface MissionDefinition {
  id: string;
  steps: MissionStep[];
}

export class MissionStateMachine {
  private readonly events: EventEmitter;
  private readonly ui: DialogueUI;
  private readonly mission: MissionDefinition;
  private readonly remaining = new Map<string, MissionStep>();

  constructor(events: EventEmitter, ui: DialogueUI, mission: MissionDefinition) {
    this.events = events;
    this.ui = ui;
    this.mission = mission;
    mission.steps.forEach(step => this.remaining.set(step.trigger, step));
  }

  start(): void {
    this.events.on('trigger', this.handleTrigger);
  }

  stop(): void {
    this.events.off?.('trigger', this.handleTrigger);
  }

  private handleTrigger = (id: string): void => {
    const step = this.remaining.get(id);
    if (!step) return;
    step.actions.forEach(action => this.execute(action));
    this.remaining.delete(id);
  };

  private execute(action: MissionAction): void {
    switch (action.type) {
      case 'dialogue':
        if (action.speaker && action.text) {
          this.ui.showDialogue(action.speaker, action.text);
        }
        break;
      case 'sound':
        if (action.src) {
          const audio = new Audio(action.src);
          audio.loop = Boolean(action.loop);
          void audio.play();
        }
        break;
      case 'spawn':
        if (action.entityId) {
          this.events.emit('spawn_entity', action.entityId);
        }
        break;
      default:
        break;
    }
  }
}
