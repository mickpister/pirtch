import { AlertsController } from '@/pirtch/components/alerts_controller';
import { ComposeForm } from '@/pirtch/features/compose/form';
import LoadingBarContainer from '@/pirtch/features/ui/containers/loading_bar_container';
import ModalContainer from '@/pirtch/features/ui/containers/modal_container';

export const Compose: React.FC = () => {
  return (
    <>
      <ComposeForm autoFocus headless redirectOnSuccess />
      <AlertsController />
      <ModalContainer />
      <LoadingBarContainer className='loading-bar' />
    </>
  );
};

// eslint-disable-next-line import/no-default-export
export default Compose;
