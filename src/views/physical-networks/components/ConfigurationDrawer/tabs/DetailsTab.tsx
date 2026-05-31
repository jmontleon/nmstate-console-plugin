import React, { FC } from 'react';
import { Link } from 'react-router-dom-v5-compat';

import DetailItem from '@utils/components/DetailItem/DetailItem';
import { getName } from '@utils/components/resources/selectors';
import { NO_DATA_DASH } from '@utils/constants';
import { getResourceUrl } from '@utils/helpers';
import { useNMStateTranslation } from '@utils/hooks/useNMStateTranslation';

import NodeNetworkConfigurationPolicyModel from '../../../../../console-models/NodeNetworkConfigurationPolicyModel';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

import { ConfigurationDetails } from '../../../utils/types';

type DetailsTabProps = {
  selectedConfiguration: ConfigurationDetails;
};

const DetailsTab: FC<DetailsTabProps> = ({ selectedConfiguration }) => {
  const { t } = useNMStateTranslation();

  const nncpURL = selectedConfiguration?.nncp
    ? getResourceUrl({
        model: NodeNetworkConfigurationPolicyModel,
        resource: selectedConfiguration?.nncp,
      })
    : undefined;

  return (
    <DescriptionList className="pf-v6-u-my-xl">
      <DescriptionListGroup>
        <DetailItem
          description={selectedConfiguration?.physicalNetworkName}
          header={t('Network name')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailItem
          description={
            nncpURL ? <Link to={nncpURL}>{getName(selectedConfiguration?.nncp)}</Link> : NO_DATA_DASH
          }
          header={t('Configuration name')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailItem
          description={selectedConfiguration?.description ?? NO_DATA_DASH}
          header={t('Description')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailItem
          description={selectedConfiguration?.uplink ?? NO_DATA_DASH}
          header={t('Uplink connection')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailItem
          description={selectedConfiguration?.aggregationMode ?? NO_DATA_DASH}
          header={t('Aggregation mode')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailItem
          description={selectedConfiguration?.mtu ?? NO_DATA_DASH}
          header={t('MTU')}
        />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default DetailsTab;
