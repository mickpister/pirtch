import { useCallback } from 'react';

import { FormattedMessage } from 'react-intl';

import { closeModal } from '@/pirtch/actions/modal';
import { Button } from '@/pirtch/components/button';
import {
  ModalActions,
  ModalBody,
  ModalShell,
  ModalTitle,
} from '@/pirtch/components/modal_shell/redesign';
import { useAppDispatch } from '@/pirtch/store';

import ColumnSettingsContainer from '../containers/column_settings_container';

const HashtagSettingsModal: React.FC<{ columnId: string }> = ({ columnId }) => {
  const dispatch = useAppDispatch();

  const handleCloseModal = useCallback(() => {
    void dispatch(
      closeModal({ modalType: 'HASHTAG_SETTINGS', ignoreFocus: false }),
    );
  }, [dispatch]);

  return (
    <ModalShell>
      <ModalTitle onClose={handleCloseModal}>
        <FormattedMessage
          id='hashtags.add_more_tags_to_column'
          defaultMessage='Add more tags to column'
        />
      </ModalTitle>
      <ModalBody>
        <ColumnSettingsContainer columnId={columnId} />
      </ModalBody>
      <ModalActions>
        <Button variant='solid' color='accent' onClick={handleCloseModal}>
          <FormattedMessage id='alt_text_modal.done' defaultMessage='Done' />
        </Button>
      </ModalActions>
    </ModalShell>
  );
};

export default HashtagSettingsModal;
