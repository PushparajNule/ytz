function Button({children, type="submit", className="", onClick}){
    return (
        <button type={type} onClick={onClick} className={`cursor-pointer hover:bg-hover border-b pl-2 pr-2 rounded-xl p-1 ${className}`}>{children}</button>
    )
}

export default Button