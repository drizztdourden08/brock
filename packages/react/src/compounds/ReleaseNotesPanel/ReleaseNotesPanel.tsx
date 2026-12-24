/* @layer renderer-shell @kind component */
import { Box, ScrollArea, Text } from '@drizztdourden08/tessera/primitives';
import { openExternal } from '../../host/open-external';
import { useText } from '../../i18n';
import { RELEASE_NOTES_TITLE } from './ReleaseNotesPanel.constants';
import type { ReleaseNotesPanelProps } from './ReleaseNotesPanel.type';
import { NotesBody } from './sub-components/NotesBody';
import './ReleaseNotesPanel.css';

const ReleaseNotesPanel = (props: ReleaseNotesPanelProps) => {
  const { title, children, markdown = false, onOpenLink = openExternal, className = '' } = props;
  const text = useText();
  const body = typeof children === 'string'
    ? <NotesBody source={children} markdown={markdown} onOpenLink={onOpenLink} />
    : children;

  return (
    <Box as="section" className={`release-notes-panel${className ? ` ${className}` : ''}`}>
      <Text as="h3" className="release-notes-panel__title">{title ?? text(RELEASE_NOTES_TITLE)}</Text>
      <ScrollArea className="release-notes-panel__content" gutter="stable">{body}</ScrollArea>
    </Box>
  );
};

export { ReleaseNotesPanel };
