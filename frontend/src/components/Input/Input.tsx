import type{ ChangeEvent } from "react";

interface InputProps{
    label:string;
    type?:string;
    value?:string;
    placeholder?:string;
    onChange:(e:ChangeEvent<HTMLInputElement>)=>void;
    required?:boolean;
    min?:string;
    step?:string
}
export function Input({label,type="text",value,placeholder,onChange,required,min,step}:InputProps){
    return(
        <div className="mb-3">
            <label className="form-label">{label}</label>
            <input className="form-control" type={type} value={value} placeholder={placeholder} onChange={onChange} required={required} min={min} step={step}></input>
         </div>
    )
}

