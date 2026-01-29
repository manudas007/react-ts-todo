import React from 'react'
type Button = {
    children:string | React.ReactNode;
    type?:"submit" | "reset" | "button";
    className:string;
    onClick?:()=> void;
}
function Button({children,type,className,onClick}:Button) {
  return (
   <button type={type} className={className} onClick={onClick}>{children}</button>
  )
}

export default Button