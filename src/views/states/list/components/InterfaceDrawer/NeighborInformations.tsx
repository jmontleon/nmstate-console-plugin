import React, { FC } from 'react';

import {
  CHASSIS_ID,
  NodeNetworkConfigurationInterfaceLLDPNeighbor,
} from '@kubevirt-ui/kubevirt-api/nmstate';
import { Stack, StackItem, Tooltip } from '@patternfly/react-core';
import { useNMStateTranslation } from '@utils/hooks/useNMStateTranslation';
import {
  getChassisId,
  getDescription,
  getIee8021Vlans,
  getPortId,
  getSystemDescription,
  getSystemName,
} from '@utils/resources/neighbors/getters';

const NeighborInformations: FC<{ neighbor: NodeNetworkConfigurationInterfaceLLDPNeighbor }> = ({
  neighbor,
}) => {
  const { t } = useNMStateTranslation();

  const chassisIdDescription = getDescription(neighbor, CHASSIS_ID);
  const portId = getPortId(neighbor);
  const chassisId = getChassisId(neighbor);
  const systemName = getSystemName(neighbor);
  const systemDescription = getSystemDescription(neighbor);
  const iee8021Vlans = getIee8021Vlans(neighbor).sort((a, b) => a.vid - b.vid);

  return (
    <Stack>
      {chassisId && (
        <StackItem component={<><strong>{chassisIdDescription}</strong>: {chassisId}</>} />
      )}

      {portId && (
        <StackItem component={<><strong>{t('Port')}</strong>: {portId}</>} />
      )}
      {systemName && (
        <StackItem component={<><strong>{t('System Name')}</strong>: {systemName}</>} />
      )}
      {systemDescription && (
        <StackItem component={<><strong>{t('System Description')}</strong>: {systemDescription}</>} />
      )}
      {iee8021Vlans && (
        <StackItem component={<><strong>{t('VLANS')}</strong>:{' '}
          {iee8021Vlans?.map((vlan, index) => (
            <>
              <Tooltip content={vlan.name} key={vlan.vid}>
                <span>{vlan.vid}</span>
              </Tooltip>
              {index !== iee8021Vlans.length - 1 ? ', ' : ''}
            </>
          ))}</>} />
      )}
    </Stack>
  );
};

export default NeighborInformations;
