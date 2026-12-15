import { Text, Group, Radio, Stack } from '@mantine/core';
import { useHelp } from './HelpContext';

type radioOptions = {
  [value: string]: number,
};

export default function DXERadioGroup(props: {
  title: string,
  options: radioOptions,
  selectedValue: number|null,
  onValueChanged: (value: number) => void,
  helpItem?: string,
  separateLines?: boolean,
}){
  const { openHelpItem } = useHelp();

  const options = Object.entries(props.options).map(([name, value]) => (
      <Radio
        value={value}
        key={value}
        label={name}
        checked={props.selectedValue === value}
        onChange={(e) => props.onValueChanged(Number(e.target.value))} />
    ));

  return (
    <Group className='radioGroup' wrap='nowrap' align='flex-start'
      onMouseEnter={() => openHelpItem(props.helpItem)}>
      <Text className='col1'>{props.title}</Text>
      {props.separateLines ? (
        <Stack gap="sm">{options}</Stack>
      ) : (
        <Group wrap='wrap'>{options}</Group>
      )}
    </Group>
  )
};
