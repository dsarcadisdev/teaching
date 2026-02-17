interface headerPropp {
    counter: number 
}

export default function Header({counter}: headerPropp) {
    return (
        <>
        <header className="bg-blue-500 text-white p-4">
            <h1 className="text-2xl font-bold">Header Component</h1>
            <p>{counter}</p>
        </header>
        </>
    )
}