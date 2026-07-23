type FormInputProps = {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    error?: string;
};

export const FormInput = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    placeholder = "Awaiting AI extraction...",
    disabled = false,
    error,
}: FormInputProps) => {
    return (
        <div className="space-y-2">
            <label
                htmlFor={name}
                className="text-sm font-medium text-gray-700"
            >
                {label}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                className={`w-full rounded-lg border px-4 py-2.5 outline-none transition
          ${error
                        ? "border-red-500"
                        : "border-gray-300 focus:border-blue-500"
                    }
          ${disabled
                        ? "cursor-not-allowed bg-gray-100"
                        : "bg-gray-50 focus:bg-white"
                    }`}
            />

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};