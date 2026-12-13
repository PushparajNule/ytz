import { useId, forwardRef } from "react"

const Input = forwardRef(function Input({label, type = "text", required = true, className = "", ...props}, ref){
    const id = useId()

    return (
        <>
        <div className="w-full">
            <div>
                {label && <label htmlFor={id}>{label}</label>}
            </div>

            <div>
                {type === "textarea" ? (
                    <textarea id={id} ref={ref} required={required} className={`${className} pl-0.5 border border-gray-400 rounded`} {...props}/>
                ) : (
                    <input id={id} type={type} ref={ref} autoComplete="on" required={required} className={`${className} pl-0.5 border border-gray-400 rounded`} {...props} />)}
            </div>
        </div>
        </>
    )
})

export default Input