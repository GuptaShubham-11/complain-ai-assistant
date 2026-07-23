type FormTextareaProps = {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    rows?: number;
    disabled?: boolean;
    error?: string;
};

export const FormTextarea = ({
    label,
    name,
    value,
    onChange,
    placeholder = "Awaiting AI extraction...",
    rows = 5,
    disabled = false,
    error,
}: FormTextareaProps) => {
    return (
        <div className="space-y-2">
            <label
                htmlFor={name}
                className="text-sm font-medium text-gray-700"
            >
                {label}
            </label>

            <textarea
                id={name}
                name={name}
                rows={rows}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                className={`w-full rounded-lg border px-4 py-3 outline-none transition resize-none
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
                <p className="text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
};