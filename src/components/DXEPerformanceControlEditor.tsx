import { Stack, Title } from '@mantine/core';
import { useHelp } from './HelpContext';

import DXESlider from './DXESlider.tsx';
import DXECheckBoxGroup from './DXECheckBoxGroup.tsx';

export default function DXEPerformanceControlEditor(props: {
  title: string,
  rangeValue: number,
  onRangeChanged: (value: number, isChangeEnd: boolean) => void,
  assignValue: number,
  onAssignChanged: (value: number) => void})
{
  const { openHelpItem } = useHelp();

  return (
    <Stack className='performanceControlEditor'
      onMouseEnter={() => openHelpItem('performance.controllers')}>
      <Title order={3}>{props.title}</Title>
      <DXESlider
        title="Range"
        selectedValue={props.rangeValue}
        maxValue={99}
        onValueChanged={(v, ce) => props.onRangeChanged(v, ce)} />
      <DXECheckBoxGroup
        title="Assign"
        options={{'Pitch': 1, 'Amp': 2, 'EG Bias': 4}}
        selectedValue={props.assignValue}
        onValueChanged={props.onAssignChanged} />
    </Stack>
  );
}