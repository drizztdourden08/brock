/* @layer renderer-shell @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { useMemo, useState } from 'react';
import { Box, Button, Flex, IconButton, Select, Text } from '@drizztdourden08/tessera/primitives';
import { fileOptions } from '../../behavior/file-options';
import { moveItem } from '../../behavior/move-item';
import { ONE_FILE_NOTE } from './LayerFileList.constants';
import type { LayerFileListProps } from './LayerFileList.type';

const LayerFileList = (props: LayerFileListProps) => {
  const { files, available, oneFileOnly = false, disabled = false, onChange } = props;
  const t = useT();
  const text = useText();
  const [picked, setPicked] = useState('');
  const full = oneFileOnly && files.length > 0;
  const options = useMemo(() => fileOptions(available, files), [available, files]);

  return (
    <Box className="layer-card__files">
      {files.length === 0 && <Text variant="caption">{t('msu:layer.noFiles')}</Text>}
      {files.map((name, index) => (
        <Flex key={name} gap="xs" align="center" className="layer-card__file">
          <Text className="layer-card__file-name" title={name}>{index + 1}. {name}</Text>
          <IconButton
            variant="ghost" size="sm" label={t('msu:layer.fileUp', { name })} disabled={disabled || index === 0}
            onClick={() => onChange(moveItem(files, index, -1))}
          >
            ↑
          </IconButton>
          <IconButton
            variant="ghost" size="sm" label={t('msu:layer.fileDown', { name })} disabled={disabled || index === files.length - 1}
            onClick={() => onChange(moveItem(files, index, 1))}
          >
            ↓
          </IconButton>
          <IconButton
            variant="ghost" size="sm" label={t('msu:layer.fileRemove', { name })} disabled={disabled}
            onClick={() => onChange(files.filter((f) => f !== name))}
          >
            ✕
          </IconButton>
        </Flex>
      ))}
      {full ? (
        <Text variant="caption">{text(ONE_FILE_NOTE)}</Text>
      ) : (
        <Flex gap="sm" align="center" className="layer-card__file-add">
          <Box className="layer-card__file-select">
            <Select
              value={picked}
              options={options}
              placeholder={options.length > 0 ? t('msu:layer.addFile') : t('msu:layer.noOtherAudio')}
              disabled={disabled || options.length === 0}
              searchable
              size="sm"
              onChange={setPicked}
            />
          </Box>
          <Button
            variant="secondary" size="sm" disabled={disabled || !picked}
            onClick={() => { onChange([...files, picked]); setPicked(''); }}
          >
            {t('msu:layer.fileAdd')}
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export { LayerFileList };
