import { useEffect, useCallback } from 'react';

import { useParams } from 'react-router-dom';

import { Helmet } from '@unhead/react/helmet';

import { Column } from '@/pirtch/components/column';
import { ColumnHeader } from '@/pirtch/components/column_header';
import { expandLinkTimeline } from 'pirtch/actions/timelines';
import StatusListContainer from 'pirtch/features/ui/containers/status_list_container';
import type { Card } from 'pirtch/models/status';
import { useAppDispatch, useAppSelector } from 'pirtch/store';

export const LinkTimeline: React.FC<{
  multiColumn: boolean;
}> = ({ multiColumn }) => {
  const { url } = useParams<{ url: string }>();
  const decodedUrl = url ? decodeURIComponent(url) : undefined;
  const dispatch = useAppDispatch();
  const firstStatusId = useAppSelector((state) =>
    decodedUrl
      ? (state.timelines.getIn([`link:${decodedUrl}`, 'items', 0]) as string)
      : undefined,
  );
  const story = useAppSelector((state) =>
    firstStatusId
      ? (state.statuses.getIn([firstStatusId, 'card']) as Card)
      : undefined,
  );

  const handleLoadMore = useCallback(
    (maxId: string) => {
      void dispatch(expandLinkTimeline(decodedUrl, { maxId }));
    },
    [dispatch, decodedUrl],
  );

  useEffect(() => {
    void dispatch(expandLinkTimeline(decodedUrl));
  }, [dispatch, decodedUrl]);

  return (
    <Column bindToDocument={!multiColumn} label={story?.title}>
      <ColumnHeader withBackButton title={story?.title} />
      <StatusListContainer
        timelineId={`link:${decodedUrl}`}
        onLoadMore={handleLoadMore}
        trackScroll
        scrollKey={`link_timeline-${decodedUrl}`}
        bindToDocument={!multiColumn}
      />

      <Helmet>
        <title>{story?.title}</title>
        <meta name='robots' content='noindex' />
      </Helmet>
    </Column>
  );
};

// eslint-disable-next-line import/no-default-export
export default LinkTimeline;
