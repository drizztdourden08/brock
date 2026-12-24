/* @layer renderer-shell @kind component */
import { ItemList } from '@drizztdourden08/tessera/composites';
import { Box, Callout, SectionHeader } from '@drizztdourden08/tessera/primitives';
import { useText } from '../../i18n';
import { useProfilesPanel } from './behavior/useProfilesPanel';
import { ProfilesPanelCreate } from './sub-components/ProfilesPanelCreate';
import { PROFILE_ROW, PROFILES_PANEL_TEXT } from './ProfilesPanel.constants';
import type { ProfilesPanelItem, ProfilesPanelProps } from './ProfilesPanel.type';
import './ProfilesPanel.css';

const ProfilesPanel = (props: ProfilesPanelProps) => {
  const {
    title, profiles, selectedId = null, onSelect, onCreate, onRename, onDelete, createOpen = false, extraFields, canSubmit, placeholder,
    newLabel, className = '',
  } = props;
  const text = useText();
  const panel = useProfilesPanel(props);
  const create = onCreate && ((close: () => void) => (
    <ProfilesPanelCreate
      close={close}
      required={createOpen}
      error={panel.createError}
      extraFields={extraFields}
      canSubmit={canSubmit}
      placeholder={placeholder ?? text(PROFILES_PANEL_TEXT.placeholder)}
      onSubmit={panel.submitCreate}
    />
  ));

  return (
    <Box className={`profiles-panel${className ? ` ${className}` : ''}`}>
      <SectionHeader title={title} />
      {panel.renameError && <Box role="alert"><Callout tone="danger">{panel.renameError}</Callout></Box>}
      <ItemList<ProfilesPanelItem>
        title={text(PROFILES_PANEL_TEXT.list)}
        items={profiles}
        getId={PROFILE_ROW.getId}
        getName={PROFILE_ROW.getName}
        render={PROFILE_ROW.render}
        selectedId={selectedId}
        onActivate={onSelect}
        actionVisibility="hover"
        create={create}
        createOpen={panel.createShown}
        onCreateOpenChange={panel.openChange}
        createLabel={newLabel ?? text(PROFILES_PANEL_TEXT.newProfile)}
        onRename={onRename && panel.submitRename}
        onDelete={onDelete}
        empty={text(PROFILES_PANEL_TEXT.empty)}
      />
    </Box>
  );
};

export { ProfilesPanel };
