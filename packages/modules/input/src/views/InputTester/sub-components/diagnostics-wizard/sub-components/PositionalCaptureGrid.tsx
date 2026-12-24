/* @layer renderer-shell @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { PositionalCaptureCell } from './PositionalCaptureCell';
import type { PositionalCaptureGridProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './PositionalCaptureGrid.css';

const PositionalCaptureGrid = (props: PositionalCaptureGridProps) => {
  const text = useText();
  const { items, activeIndex, inputPhaseActive, onSelect, onClear } = props;

  return (
    <Box as="ul" className="pos-grid" aria-label={text(msg('input:tester.positional.inputs'))}>
      {items.map((item, index) => (
        <PositionalCaptureCell
          key={item.id}
          item={item}
          index={index}
          isCurrent={inputPhaseActive && index === activeIndex}
          onSelect={onSelect}
          onClear={onClear}
        />
      ))}
    </Box>
  );
};

export { PositionalCaptureGrid };
