import type { ChangeEvent } from "react";

interface Option {
    value: string;
    label: string;
}

interface SelectProps {
    label: string;
    value: string;
    options: Option[];
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    required?: boolean;
}

export function Select({ label, value, options, onChange, required = false}: SelectProps) {
    return (
        <div className="mb-3">
            <label className="form-label"> {label} </label>
            <select className="form-select" value={value} onChange={onChange} required={required} >
                <option value=""> Select {label}  </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value} > {option.label}
                    </option> ))}
            </select>
        </div>
    );
}