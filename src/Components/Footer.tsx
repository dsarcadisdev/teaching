interface PropFooter {
    bgColor: string
}
export default function Footer({bgColor}:PropFooter) {
    return (
        <>
        <footer className={`${bgColor} text-white p-4 mt-8`}>
            <p className="text-center">Footer Component</p>
        </footer>
        </>
    )
}