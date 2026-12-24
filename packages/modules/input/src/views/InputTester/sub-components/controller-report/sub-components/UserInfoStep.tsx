/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import type { ChangeEvent } from 'react';
import { Field, Text, TextInput, Textarea } from '@drizztdourden08/tessera/primitives';
import type { UserInfoStepProps } from '../controller-report-form.type';
import { ReportingAsLine } from './ReportingAsLine';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const UserInfoStep = (props: UserInfoStepProps) => {
  const text = useText();
  const { identity, email, setEmail, emailTouched, emailValid, name, setName, additionalInfo, setAdditionalInfo, debugText } = props;
  const handleEmail = useCallback((e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value), [setEmail]);
  const handleName = useCallback((e: ChangeEvent<HTMLInputElement>) => setName(e.target.value), [setName]);
  const handleInfo = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => setAdditionalInfo(e.target.value),
    [setAdditionalInfo],
  );

  return (
    <>
      {identity ? (
        <ReportingAsLine displayName={identity.displayName} githubHandle={identity.githubHandle} />
      ) : (
        <>
          <Field label={text(msg('input:tester.report.email'))} required error={emailTouched && !emailValid ? text(msg('input:tester.report.invalidEmail')) : undefined}>
            <TextInput type="email" placeholder={text(msg('input:tester.report.emailPlaceholder'))} value={email} onChange={handleEmail} />
          </Field>

          <Field label={text(msg('input:tester.report.name'))} hint={text(msg('input:tester.report.optional'))}>
            <TextInput placeholder={text(msg('input:tester.report.namePlaceholder'))} value={name} onChange={handleName} />
          </Field>
        </>
      )}

      <Field label={text(msg('input:tester.report.additional'))} hint={text(msg('input:tester.report.additionalHint'))}>
        <Textarea rows={4} value={additionalInfo} onChange={handleInfo} />
      </Field>

      <Text as="p" className="controller-report__hint">
        {text(msg('input:tester.report.autoIncluded'))}
      </Text>
      <Text as="pre" className="controller-report__section-text">{debugText ?? text(msg('input:tester.common.collecting'))}</Text>
    </>
  );
};

export { UserInfoStep };
