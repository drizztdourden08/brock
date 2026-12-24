/* @layer renderer-shell @kind component */
import { Icon, Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { recordOutcomeOf } from '../positional-capture/record-outcome-of';
import { OUTCOME_ICONS } from '../positional-capture/positional-capture.constants';
import type { PositionalSummaryTableProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './PositionalSummaryTable.css';

const PositionalSummaryTable = (props: PositionalSummaryTableProps) => {
  const text = useText();
  const { records } = props;

  return (
    <Table striped aria-label={text(msg('input:tester.positional.table'))} className="pos-summary">
      <TableSection head>
        <TableRow>
          <TableCell header>{text(msg('input:tester.positional.input'))}</TableCell>
          <TableCell header>{text(msg('input:tester.positional.fired'))}</TableCell>
          <TableCell header>{text(msg('input:tester.positional.result'))}</TableCell>
        </TableRow>
      </TableSection>
      <TableSection>
        {records.map((record) => {
          const outcome = recordOutcomeOf(record);
          return (
            <TableRow key={record.id} className="pos-summary__row" data-outcome={outcome.kind}>
              <TableCell>{record.askedLabel}</TableCell>
              <TableCell className="pos-summary__fired">{record.firedPositionalName ?? '-'}</TableCell>
              <TableCell className="pos-summary__outcome">
                <Icon name={OUTCOME_ICONS[outcome.kind]} /> {text(outcome.text)}
              </TableCell>
            </TableRow>
          );
        })}
      </TableSection>
    </Table>
  );
};

export { PositionalSummaryTable };
