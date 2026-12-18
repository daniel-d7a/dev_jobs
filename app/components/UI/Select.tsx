interface SelectProps {
  options: Record<string | number, string>;
  onChange: (value: string) => void;
  value: string | number;
}

export default function Select({ options, onChange, value }: SelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-[#E4E4E7] px-3 py-3 outline-0"
    >
      {Object.entries(options).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
