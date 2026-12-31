/* @layer renderer-shell @kind hook */
import { useCallback, useState } from 'react';
import { probeServer, serverAddressError, slotNameError } from '../../../../archipelago';
import { useRandomizerGame } from '../../../game-registry/behavior/useRandomizerGame';
import { CONNECTION_TEXT } from '../ServerFields/ServerFields.constants';
import type { ConnectionForm } from '../connection-form.type';
import { probeConfigOf } from '../probe-config-of';
import type { CheckedForm, ServerCheck } from '../server-check.type';

const useServerCheck = (form: ConnectionForm): ServerCheck => {
  const archipelago = useRandomizerGame()?.archipelago;
  const [checked, setChecked] = useState<CheckedForm | null>(null);
  const formKey = JSON.stringify(form);
  const current = checked?.form === formKey ? checked : null;
  const check = useCallback(() => {
    const { host, port, slotName } = form;
    const problem = serverAddressError({ host, port }) ?? (slotName === '' ? null : slotNameError(slotName));
    if (problem !== null) {
      setChecked({ form: formKey, answer: { ok: false, message: problem } });
      return;
    }
    const config = probeConfigOf(form, archipelago);
    setChecked({ form: formKey, answer: null });
    void probeServer(config).then((result) => {
      const accepted = config.slot === undefined ? CONNECTION_TEXT.reachable : CONNECTION_TEXT.slotAccepted;
      const answer = { ok: result.ok, message: result.ok ? accepted : result.reason };
      setChecked((last) => (last?.form === formKey ? { form: formKey, answer } : last));
    });
  }, [form, formKey, archipelago]);
  return { checking: current !== null && current.answer === null, answer: current?.answer ?? null, check };
};

export { useServerCheck };
