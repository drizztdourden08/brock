/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { useText } from '../../i18n';
import { palette } from '../palette';
import { usePaletteOpen } from '../usePaletteOpen';
import type { SearchButtonProps } from './SearchButton.type';

const SearchButton = (props: SearchButtonProps) => {
  const { className = '' } = props;
  const open = usePaletteOpen();
  const text = useText();
  return (
    <IconButton
      variant="ghost"
      size="sm"
      active={open}
      label={text(msg('brock-shell:search.button', { shortcut: 'Ctrl+K' }))}
      className={`search-button${className ? ` ${className}` : ''}`}
      onClick={palette.toggle}
      data-app-region="no-drag"
    >
      <Icon name="search" effect="twinkle" size={14} className="search-glass" />
    </IconButton>
  );
};

export { SearchButton };
