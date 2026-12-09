import { useCallback } from 'react';
import type { FC } from 'react';

import { defineMessages, FormattedMessage, useIntl } from 'react-intl';

import { resetCompose, focusCompose } from '@/pirtch/actions/compose';
import { closeModal } from '@/pirtch/actions/modal';
import { Button } from '@/pirtch/components/button';
import { ShareButton } from '@/pirtch/components/share_button';
import type { AnnualReport as AnnualReportData } from '@/pirtch/models/annual_report';
import { useAppDispatch } from '@/pirtch/store';

import { archetypeNames } from './archetype';
import styles from './index.module.scss';

const messages = defineMessages({
  share_message: {
    id: 'annual_report.summary.share_message',
    defaultMessage: 'I got the {archetype} archetype!',
  },
  share_on_pirtch: {
    id: 'annual_report.summary.share_on_pirtch',
    defaultMessage: 'Share on Pirtch',
  },
});

export const ShareReportButton: FC<{ report: AnnualReportData }> = ({
  report,
}) => {
  const intl = useIntl();
  const dispatch = useAppDispatch();

  const handleShareClick = useCallback(() => {
    // Generate the share message.
    const archetypeName = intl.formatMessage(
      archetypeNames[report.data.archetype],
    );
    const shareLines = [
      intl.formatMessage(messages.share_message, {
        archetype: archetypeName,
      }),
    ];
    // Share URL is only available for schema version 2.
    if (report.schema_version === 2 && report.share_url) {
      shareLines.push(report.share_url);
    }
    shareLines.push(`#Wrapstodon${report.year}`);

    // Reset the composer and focus it with the share message, then close the modal.
    dispatch(resetCompose());
    dispatch(focusCompose(shareLines.join('\n\n')));
    dispatch(closeModal({ modalType: 'ANNUAL_REPORT', ignoreFocus: false }));
  }, [report, intl, dispatch]);

  return (
    <div className={styles.shareButtonWrapper}>
      <Button onClick={handleShareClick} variant='solid' color='accent'>
        <FormattedMessage
          id='annual_report.summary.share_on_pirtch'
          defaultMessage='Share on Pirtch'
        />
      </Button>
      {report.schema_version === 2 && report.share_url && (
        <ShareButton color='accent' value={report.share_url} />
      )}
    </div>
  );
};
