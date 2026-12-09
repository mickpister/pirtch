import { FormattedMessage } from 'react-intl';

import { CircularProgress } from '@/pirtch/components/circular_progress';
import { Column } from '@/pirtch/components/column';
import { ColumnHeader } from '@/pirtch/components/column_header';
import { Skeleton } from '@/pirtch/components/skeleton';

import classes from './styles.module.scss';

export const ColumnLoading: React.FC = () => (
  <Column>
    <ColumnHeader title={<Skeleton width='120px' />} />

    <div className='scrollable'>
      <div className={classes.loadingWrapper}>
        <CircularProgress size={30} strokeWidth={2} />
        <FormattedMessage
          id='loading_indicator.label'
          defaultMessage='Loading…'
        />
      </div>
    </div>
  </Column>
);
