import React, { FC } from 'react';

import { Modal, ModalBody, ModalFooter, ModalHeader, PageSection, Title } from '@patternfly/react-core';
import { NodeNetworkConfigurationInterface } from '@types';
import { useNMStateTranslation } from '@utils/hooks/useNMStateTranslation';

import { InterfaceDrawerTabId, InterfaceDrawerTabProps } from './constants';
import InterfaceDrawerDetailsTab from './InterfaceDrawerDetailsTab';
import InterfaceDrawerYAMLFooter from './InterfaceDrawerFooter';
import InterfaceDrawerYAMLTab from './InterfaceDrawerYAMLTab';

type InterfaceDrawerProps = {
  selectedInterface: NodeNetworkConfigurationInterface;
  onClose: () => void;
};

const InterfaceDrawer: FC<InterfaceDrawerProps> = ({ selectedInterface, onClose }) => {
  const { t } = useNMStateTranslation();

  const Tabs: InterfaceDrawerTabProps[] = [
    {
      title: t('Details'),
      id: 'drawer-details',
      component: InterfaceDrawerDetailsTab,
    },
    {
      title: t('YAML'),
      id: 'drawer-yaml',
      component: InterfaceDrawerYAMLTab,
    },
  ];

  const selectedTab = (location.hash.replace('#', '') as InterfaceDrawerTabId) || Tabs?.[0]?.id;

  const SelectedTabComponent =
    Tabs.find((tab) => tab.id === selectedTab)?.component ?? Tabs?.[0]?.component;

  return (
    <Modal
      aria-label="Interface drawer"
      className="ocs-modal co-catalog-page__overlay co-catalog-page__overlay--right interface-drawer"
      isOpen={!!selectedInterface}
      onClose={onClose}
      disableFocusTrap
      data-test="interface-drawer"
    >
      <ModalHeader><Title headingLevel="h2">{selectedInterface?.name}</Title></ModalHeader>
      <ModalBody>
        <div className="co-m-horizontal-nav pf-u-px-md">
          <ul className="co-m-horizontal-nav__menu">
            {Tabs.map((tab) => (
              <li
                key={tab.id}
                className={`co-m-horizontal-nav__menu-item ${
                  selectedTab === tab.id ? 'co-m-horizontal-nav-item--active' : ''
                }`}
                data-test={`horizontal-tab-${tab.id}`}
              >
                <a
                  data-test-id="horizontal-link-Details"
                  href={`${location.pathname}${location.search}#${tab.id}`}
                >
                  {tab.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <PageSection variant="secondary">
          <SelectedTabComponent selectedInterface={selectedInterface} />
        </PageSection>
      </ModalBody>
      {selectedTab === 'drawer-yaml' && (
        <ModalFooter>
          <InterfaceDrawerYAMLFooter selectedInterface={selectedInterface} />
        </ModalFooter>
      )}
    </Modal>
  );
};

export default InterfaceDrawer;
