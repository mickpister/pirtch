import PropTypes from 'prop-types';
import { PureComponent } from 'react';

import { FormattedMessage } from 'react-intl';

import { Helmet } from '@unhead/react/helmet';
import { withRouter } from 'react-router-dom';

import ImmutablePropTypes from 'react-immutable-proptypes';
import { connect } from 'react-redux';

import { addColumn, removeColumn, moveColumn } from 'pirtch/actions/columns';
import { fetchList } from 'pirtch/actions/lists';
import { openModal } from 'pirtch/actions/modal';
import { connectListStream } from 'pirtch/actions/streaming';
import { expandListTimeline } from 'pirtch/actions/timelines';
import { Column } from '@/pirtch/components/column';
import { LoadingIndicator } from 'pirtch/components/loading_indicator';
import { BundleColumnError } from 'pirtch/features/ui/components/bundle_column_error';
import StatusListContainer from 'pirtch/features/ui/containers/status_list_container';
import { WithRouterPropTypes } from 'pirtch/utils/react_router';
import { ColumnHeader, ColumnSettingsMenu } from '@/pirtch/components/column_header';
import { MenuItem, MenuItemLink } from '@/pirtch/components/menu';
import { MultiColumnMenuItems } from '@/pirtch/components/column_header/multicolumn_settings';

const mapStateToProps = (state, props) => ({
  list: state.getIn(['lists', props.params.id]),
  hasUnread: state.getIn(['timelines', `list:${props.params.id}`, 'unread']) > 0,
});

class ListTimeline extends PureComponent {

  static propTypes = {
    params: PropTypes.object.isRequired,
    dispatch: PropTypes.func.isRequired,
    columnId: PropTypes.string,
    hasUnread: PropTypes.bool,
    multiColumn: PropTypes.bool,
    list: PropTypes.oneOfType([ImmutablePropTypes.map, PropTypes.bool]),
    intl: PropTypes.object.isRequired,
    ...WithRouterPropTypes,
  };

  handlePin = () => {
    const { columnId, dispatch } = this.props;

    if (columnId) {
      dispatch(removeColumn(columnId));
    } else {
      dispatch(addColumn('LIST', { id: this.props.params.id }));
      this.props.history.push('/');
    }
  };

  handleMove = (dir) => {
    const { columnId, dispatch } = this.props;
    dispatch(moveColumn(columnId, dir));
  };

  componentDidMount () {
    const { dispatch } = this.props;
    const { id } = this.props.params;

    dispatch(fetchList(id));
    dispatch(expandListTimeline(id));

    this.disconnect = dispatch(connectListStream(id));
  }

  componentDidUpdate (prevProps) {
    const { dispatch, params: {id} } = this.props;

    if (id !== prevProps.params.id) {
      if (this.disconnect) {
        this.disconnect();
        this.disconnect = null;
      }

      dispatch(fetchList(id));
      dispatch(expandListTimeline(id));

      this.disconnect = dispatch(connectListStream(id));
    }
  }

  componentWillUnmount () {
    if (this.disconnect) {
      this.disconnect();
      this.disconnect = null;
    }
  }

  handleLoadMore = maxId => {
    const { id } = this.props.params;
    this.props.dispatch(expandListTimeline(id, { maxId }));
  };

  handleDeleteClick = () => {
    const { dispatch, columnId } = this.props;
    const { id } = this.props.params;

    dispatch(openModal({ modalType: 'CONFIRM_DELETE_LIST', modalProps: { listId: id, columnId } }));
  };

  render () {
    const { hasUnread, columnId, multiColumn, list } = this.props;
    const { id } = this.props.params;
    const pinned = !!columnId;
    const title  = list ? list.get('title') : id;

    if (typeof list === 'undefined') {
      return (
        <Column>
          <div className='scrollable'>
            <LoadingIndicator />
          </div>
        </Column>
      );
    } else if (list === false) {
      return (
        <BundleColumnError multiColumn={multiColumn} errorType='routing' />
      );
    }

    return (
      <Column bindToDocument={!multiColumn} label={title}>
        <ColumnHeader
          title={title}
          withBackButton={multiColumn && !pinned && 'auto'}
          extraButtons={
            <ColumnSettingsMenu
              label={
                <FormattedMessage id='custom_feed.options' defaultMessage='Feed Options' />
              }
            >
              <MenuItemLink as='link' to={`/lists/${id}/edit`}>
                <FormattedMessage id='custom_feed.edit' defaultMessage='Edit feed' />
              </MenuItemLink>
              <MenuItemLink as='link' to={`/lists/${id}/members`}>
                <FormattedMessage id='custom_feed.manage_accounts' defaultMessage='Manage members' />
              </MenuItemLink>
              <MenuItem onClick={this.handleDeleteClick}>
                <FormattedMessage id='custom_feed.delete' defaultMessage='Delete feed' />
              </MenuItem>
              {multiColumn &&
                <MultiColumnMenuItems
                  withDivider
                  pinned={pinned}
                  onPin={this.handlePin}
                  onMove={this.handleMove}
                />
              }
            </ColumnSettingsMenu>
          }
        />
        <StatusListContainer
          trackScroll={!pinned}
          scrollKey={`list_timeline-${columnId}`}
          timelineId={`list:${id}`}
          onLoadMore={this.handleLoadMore}
          emptyMessage={
            <FormattedMessage id='empty_column.custom_feed' defaultMessage='There is nothing in this custom feed yet. When members of this feed post new statuses, they will appear here.' />
          }
          bindToDocument={!multiColumn}
        />

        <Helmet>
          <title>{title}</title>
          <meta name='robots' content='noindex' />
        </Helmet>
      </Column>
    );
  }

}

export default withRouter(connect(mapStateToProps)(ListTimeline));
