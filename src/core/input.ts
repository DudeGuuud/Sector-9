export interface InputState {
  forward: -1 | 0 | 1;
  right: -1 | 0 | 1;
  sprint: boolean;
  flashlight: boolean;
}

export function createInputManager(): InputState {
  const state: InputState = {
    forward: 0,
    right: 0,
    sprint: false,
    flashlight: false
  };

  function handleKey(value: string, isDown: boolean) {
    switch (value) {
      case 'KeyW':
        state.forward = isDown ? 1 : (state.forward === 1 ? 0 : state.forward);
        break;
      case 'KeyS':
        state.forward = isDown ? -1 : (state.forward === -1 ? 0 : state.forward);
        break;
      case 'KeyA':
        state.right = isDown ? -1 : (state.right === -1 ? 0 : state.right);
        break;
      case 'KeyD':
        state.right = isDown ? 1 : (state.right === 1 ? 0 : state.right);
        break;
      case 'ShiftLeft':
        state.sprint = isDown;
        break;
      case 'KeyF':
        if (isDown) state.flashlight = !state.flashlight;
        break;
      default:
        break;
    }
  }

  window.addEventListener('keydown', (e: KeyboardEvent) => handleKey(e.code, true));
  window.addEventListener('keyup', (e: KeyboardEvent) => handleKey(e.code, false));
  return state;
}
