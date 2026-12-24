/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useMemo } from 'react';
import { Box, EmptyState, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { formatBytes } from '@drizztdourden08/brock-core';
import { previewTotals } from '../../behavior/preview-totals';
import { CandidateRow } from '../CandidateRow';
import type { PreviewStepProps } from './PreviewStep.type';

const netLabel = (net: number): string => (net < 0 ? `+${formatBytes(-net)}` : `−${formatBytes(net)}`);

const PreviewStep = (props: PreviewStepProps) => {
  const { analysis, convertibleCount } = props;
  const t = useT();
  const totals = useMemo(() => previewTotals(analysis.candidates), [analysis.candidates]);
  const net = totals.currentBytes - totals.estimatedBytes;

  if (analysis.candidates.length === 0) {
    return <EmptyState message={t('msu:optimize.allOneFormat')} />;
  }

  return (
    <Box className="msu-optimize__step">
      <Box className="detail-panel__grid">
        <Text className="detail-panel__label">{t('msu:optimize.measured')}</Text>
        <Text className="detail-panel__value">
          {formatBytes(totals.currentBytes)} <Icon name="arrow-right" inline /> {formatBytes(totals.estimatedBytes)}
          {' · '}
          <Text as="span" className={net < 0 ? 'msu-optimize__cell--bad' : undefined}>
            {netLabel(net)}
          </Text>
        </Text>

        <Text className="detail-panel__label">{t('msu:optimize.converts')}</Text>
        <Text className="detail-panel__value">
          {analysis.alreadyTargetCount > 0
            ? t('msu:optimize.fileCountHeld', { count: convertibleCount, held: analysis.alreadyTargetCount })
            : t('msu:optimize.fileCount', { count: convertibleCount })}
        </Text>

        {totals.growingCount > 0 && (
          <>
            <Text className="detail-panel__label">{t('msu:optimize.grows')}</Text>
            <Text className="detail-panel__value">
              {t('msu:optimize.growing', { count: totals.growingCount })}
            </Text>
          </>
        )}

        {(totals.unmeasuredCount > 0 || totals.excludedCount > 0) && (
          <>
            <Text className="detail-panel__label">{t('msu:optimize.unmeasured')}</Text>
            <Text className="detail-panel__value">
              {totals.excludedCount > 0
                ? t('msu:optimize.noLengthExcluded', { count: totals.unmeasuredCount, excluded: totals.excludedCount })
                : t('msu:optimize.noLength', { count: totals.unmeasuredCount })}
            </Text>
          </>
        )}
      </Box>

      <Box className="msu-optimize__rows">
        {analysis.candidates.map((row) => <CandidateRow key={row.name} row={row} />)}
      </Box>
    </Box>
  );
};

export { PreviewStep };
