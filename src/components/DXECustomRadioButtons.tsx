import React from 'react';
import { Group, Radio } from '@mantine/core';
import { useHelp } from './HelpContext';

type customRadioOptions = {
  [value: string]: React.JSX.Element
};

export default function DXECustomRadioButtons(props: {
  options: customRadioOptions,
  selectedValue: string,
  className?: string,
  onValueChanged: (value: string) => void,
  helpItem?: string,
}){
  const { openHelpItem } = useHelp();

  return (
    <Radio.Group
      value={props.selectedValue}
      onChange={props.onValueChanged}
      className={props.className + " customRadioButtons"}
      ml="0" pl='0'
      onMouseEnter={() => openHelpItem(props.helpItem)}>
      <Group mt="xs" gap="sm" grow={false} ml="0">
        {Object.entries(props.options).map(([value, contents]) => (
          <Radio.Card value={value} key={value} withBorder={true} w='auto'
            data-checked={props.selectedValue === value}>
            <Group wrap="nowrap" p="xs">
              {contents}
            </Group>
          </Radio.Card>
        ))}
      </Group>
    </Radio.Group>
  )
}