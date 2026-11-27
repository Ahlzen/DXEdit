import { Slider, Text, Group } from '@mantine/core';
import { useHelp } from './HelpContext';

type formatter = (value: number) => string;

const defaultFormatter = function(val: number) {
   return String(val);
}

export default function DXESlider(props: {
  title: string,
  selectedValue: number,
  maxValue: number,
  onValueChanged: (value: number, isChangeEnd: boolean) => void,
  valueFormatter?: formatter,
  onHoverChanged?: (hover: boolean) => void,
  helpItem?: string,
}){
  const { openHelpItem } = useHelp();
  const formatter = props.valueFormatter || defaultFormatter;

  const handleMouseEnter = () => {
    if (props.onHoverChanged)
      props.onHoverChanged(true);
    openHelpItem(props.helpItem);
  }
  
  const handleMouseLeave = () => {
    if (props.onHoverChanged)
      props.onHoverChanged(false);
  }

  return (
    <div className="slider"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      >
      <Group>
        <Text className='col1'>{props.title}</Text>
        <Slider
          title={props.title}
          value={props.selectedValue}
          min={0}
          max={props.maxValue}
          w='10rem'
          label={null}
          onChange={(e) => props.onValueChanged(Number(e), false)}
          onChangeEnd={(e) => props.onValueChanged(Number(e), true)} />
        <Text size='sm'><b>{formatter(props.selectedValue)}</b></Text>
      </Group>
    </div>
  )
};
