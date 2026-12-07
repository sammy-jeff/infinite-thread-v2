'use client'
import React, { ChangeEvent, FC, InputHTMLAttributes, ReactNode, useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
  label?:string;
  className?:string;
  val?:any;
  onChange?:any,
  htmlFor?:string
  children?:ReactNode
}
const FloatingLabelInput:FC<InputProps> = ({ label,className,val,onChange,children, htmlFor,...props}) => {
  

  return (
    <div className="floating__input__container mt-6 bg-transparent border-none gap-y-1">
      <input
        {...props}
        className={`${className}`}
        placeholder=" " // Placeholder is used to trigger peer focus state\
        onChange={onChange}
        
      />
      <label
        className={`${val?.length>=1?'active__label':''}`}
        htmlFor={htmlFor}
      >
        {label}
      </label>
      {children?children:null}
    </div>
  );
};

export default FloatingLabelInput;
