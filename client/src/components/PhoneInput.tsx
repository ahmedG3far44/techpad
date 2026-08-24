interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
}

const normalizeInput = (value: string) => {
  const cleaned = value.replace(/[^\d]/g, "");
  return cleaned.length > 11 ? cleaned.slice(0, 11) : cleaned;
};

const displayValue = (value: string) => {
  if (value.startsWith("+20")) return value;
  const cleaned = normalizeInput(value);
  if (cleaned.startsWith("20")) return `+${cleaned}`;
  return cleaned;
};

function PhoneInput({
  value,
  onChange,
  disabled = false,
  required = false,
}: PhoneInputProps) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-surface-400 bg-surface-100 border-r border-surface-300 rounded-l-lg">
        <span className="text-sm font-medium">+20</span>
      </div>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="10XXXXXXXXX"
        required={required}
        disabled={disabled}
        value={displayValue(value)}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-16 pr-3.5 py-2.5 bg-surface-50 rounded-lg border border-surface-300 focus:outline-none focus:border-primary-600 focus:bg-white focus:ring-1 focus:ring-primary-600 transition-all text-surface-900 placeholder-surface-400 text-sm disabled:opacity-60"
      />
    </div>
  );
}

export default PhoneInput;