/* @layer renderer-shell @kind types */
import type React from 'react';
import type { ByteColorKey, ByteStatus, GyroState } from '../hid-calibration.type';
import type { Text } from '@drizztdourden08/brock-core/i18n';

type ByteGridItem = { id: string; label: string; status: string };

interface ByteGridProps {
  latestBytes: Uint8Array;
  byteStatuses: ByteStatus[];
  gyroState: GyroState;
  stickPickMode: boolean;
  stickPickedBytes: number[];
  triggerPickMode: boolean;
  triggerPickedByte: number | null;
  inputPhaseActive: boolean;
  lastReportId: number;
  baselineRef: React.RefObject<Uint8Array>;
  excludedRef: React.RefObject<Set<number>>;
  itemsRef: React.RefObject<ByteGridItem[]>;
  activeIdxRef: React.RefObject<number>;
  inputPhaseActiveRef: React.RefObject<boolean>;
  getByteColorKey: (idx: number) => ByteColorKey;
  onByteClick: (idx: number) => void;
}

type BytePickMode = 'stick' | 'trigger' | 'none';

interface ByteCellTitleParams {
  index: number;
  value: number;
  status: ByteStatus;
  pickMode: BytePickMode;
  isPicked: boolean;
  activeItem: ByteGridItem | undefined;
}

interface ByteCellState {
  delta: number;
  signed: boolean;
  isPicked: boolean;
  dimmed: boolean;
  title: Text;
}

interface ByteCellProps {
  index: number;
  value: number;
  grid: ByteGridProps;
}

type ByteGridLegendProps = Pick<ByteGridProps, 'gyroState' | 'stickPickMode' | 'triggerPickMode'>;

export type { ByteCellProps, ByteCellState, ByteCellTitleParams, ByteGridLegendProps, ByteGridProps, BytePickMode };
