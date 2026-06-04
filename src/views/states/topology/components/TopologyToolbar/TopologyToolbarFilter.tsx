import React, { Dispatch, FC, SetStateAction, useState } from 'react';

import {
  MenuToggle,
  MenuToggleElement,
  Select,
  SelectList,
  SelectOption,
  ToolbarFilter,
} from '@patternfly/react-core';
import { FilterIcon } from '@patternfly/react-icons';
import { useNMStateTranslation } from '@utils/hooks/useNMStateTranslation';

import './TopologyToolbar.scss';

type TopologyToolbarFilterProps = {
  selectedNodeFilters: string[];
  setSelectedNodeFilters: Dispatch<SetStateAction<string[]>>;
  nodeNames: string[];
};
const TopologyToolbarFilter: FC<TopologyToolbarFilterProps> = ({
  nodeNames,
  selectedNodeFilters,
  setSelectedNodeFilters,
}) => {
  const { t } = useNMStateTranslation();
  const [isNodeFilterExpanded, setIsNodeFilterExpanded] = useState(false);

  const onClearAllFilters = () => setSelectedNodeFilters([]);
  const onNodeFilterSelect = (_event: React.MouseEvent<Element, MouseEvent> | undefined, selection: string | number | undefined) => {
    if (selection === undefined) return;
    const selectionStr = String(selection);
    setSelectedNodeFilters((prevFilters) => {
      if (prevFilters.includes(selectionStr)) {
        return prevFilters.filter((value) => value !== selectionStr);
      }
      return [...prevFilters, selectionStr];
    });
  };
  return (
    <ToolbarFilter
      labels={selectedNodeFilters}
      deleteLabel={(_, chip) =>
        setSelectedNodeFilters(selectedNodeFilters.filter((filter) => filter !== chip))
      }
      deleteLabelGroup={onClearAllFilters}
      categoryName="nodes"
    >
      <Select
        role="menu"
        toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
          <MenuToggle
            ref={toggleRef}
            onClick={() => setIsNodeFilterExpanded(!isNodeFilterExpanded)}
            isExpanded={isNodeFilterExpanded}
            className="topology-filter__toggle"
            icon={<FilterIcon className="topology-filter__icon" />}
          >
            {t('Filter')}
          </MenuToggle>
        )}
        onSelect={onNodeFilterSelect}
        selected={selectedNodeFilters}
        isOpen={isNodeFilterExpanded}
        onOpenChange={(isOpen) => setIsNodeFilterExpanded(isOpen)}
      >
        <SelectList>
          {nodeNames.map((name) => (
            <SelectOption
              hasCheckbox
              key={name}
              value={name}
              isSelected={selectedNodeFilters.includes(name)}
            >
              {name}
            </SelectOption>
          ))}
        </SelectList>
      </Select>
    </ToolbarFilter>
  );
};

export default TopologyToolbarFilter;
