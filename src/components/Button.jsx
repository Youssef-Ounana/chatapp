import React from 'react'

const Button = (props) => {
  return (
    <button type={props.type} class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        {props.children}
    </button>
  )
}

export default Button
