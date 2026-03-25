export class DialogueUI {
  private readonly container: HTMLElement;
  private readonly speakerEl: HTMLDivElement;
  private readonly textEl: HTMLParagraphElement;

  constructor(root: HTMLElement) {
    this.container = document.createElement('div');
    this.container.className = 'dialogue-ui';
    Object.assign(this.container.style, {
      position: 'absolute',
      bottom: '32px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(10, 10, 10, 0.8)',
      color: '#f5f5f5',
      padding: '16px 24px',
      fontFamily: 'monospace',
      borderRadius: '8px',
      minWidth: '320px',
      display: 'none'
    });

    this.speakerEl = document.createElement('div');
    this.speakerEl.style.fontWeight = 'bold';
    this.textEl = document.createElement('p');

    this.container.append(this.speakerEl, this.textEl);
    root.appendChild(this.container);
  }

  showDialogue(speaker: string, text: string, duration = 3000): void {
    this.speakerEl.textContent = speaker;
    this.textEl.textContent = text;
    this.container.style.display = 'block';
    window.setTimeout(() => this.hide(), duration);
  }

  hide(): void {
    this.container.style.display = 'none';
  }
}
