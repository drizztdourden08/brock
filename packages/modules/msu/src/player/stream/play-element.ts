/* @layer core @kind logic */
const playElement = (element: HTMLAudioElement): void => {
  void element.play().catch(() => undefined);
};

export { playElement };
