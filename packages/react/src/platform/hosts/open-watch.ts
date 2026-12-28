/* @layer renderer-shell @kind logic */
import type { AppIpcApi, DocumentWatchListener } from '@drizztdourden08/brock-core';

const openWatch = async (api: AppIpcApi, start: (id: string) => Promise<void>, listener: DocumentWatchListener): Promise<() => void> => {
  const id = crypto.randomUUID();
  const stopEvents = api.onDocumentWatch((from, event) => {
    if (from === id) listener(event);
  });
  try {
    await start(id);
  } catch (error) {
    stopEvents();
    throw error;
  }
  let open = true;
  return () => {
    if (!open) return;
    open = false;
    stopEvents();
    void api.documentUnwatch(id).catch(() => undefined);
  };
};

export { openWatch };
