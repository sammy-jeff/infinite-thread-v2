import React, { ButtonHTMLAttributes, FC } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text_color?: string;
    text?:string;
    // className:string
  }
const AuthButton:FC<ButtonProps> = ({text_color,children,text,className,...props}) => {
  return (
    <button
        {...props}
        style={{ color: text_color }}
    >
        {children?children:null}
        {text}
    </button>
  )
}

export default AuthButton