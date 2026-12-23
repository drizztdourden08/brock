/* @layer core @kind logic */
import { playElement } from './play-element';

const followContext = (ctx: AudioContext, element: HTMLAudioElement): (() => void) => {
  const sync = (): void => {
    if (ctx.state !== 'running') element.pause();
    else if (!element.ended) playElement(element);
  };
  ctx.addEventListener('statechange', sync);
  return () => { ctx.removeEventListener('statechange', sync); };
};

export { followContext };
