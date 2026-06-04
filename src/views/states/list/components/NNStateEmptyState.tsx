import React, { FC } from 'react';

import { EmptyState } from '@patternfly/react-core';
import { useNMStateTranslation } from '@utils/hooks/useNMStateTranslation';

const NNStateEmptyState: FC = () => {
  const { t } = useNMStateTranslation();
  return (
    <EmptyState variant="full" headingLevel="h5" titleText={t('No NodeNetworkStates found')} />
  );
};

export default NNStateEmptyState;
