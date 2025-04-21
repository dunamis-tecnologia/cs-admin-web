import Select from 'react-select';
import makeAnimated from 'react-select/animated';

type OptionType = {
  value: string;
  label: string;
};

type MultiSelectProps = {
  label: string;
  options: OptionType[];
};

const animatedComponents = makeAnimated();

export default function MultiSelect({ label, options }: MultiSelectProps) {
  return (
    <div>
      <label className='block text-sm font-medium text-gray-700 min-w-60'>
        <span>{label}</span>
        <Select
          components={animatedComponents}
          isMulti
          options={options}
          isClearable={true}
          isSearchable={true}
          isDisabled={false}
          isLoading={false}
          isRtl={false}
        />
      </label>
    </div>
  );
}
