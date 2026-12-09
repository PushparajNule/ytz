
function Loading({text}) {
    return (
    <div className="h-full flex justify-center items-center text-2xl"><p>Loading {text && `${text}`}...</p></div>
    )
}

export default Loading