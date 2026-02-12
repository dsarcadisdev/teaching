import { useState } from "react";
import { ThumbsUp, PenLine } from "lucide-react";


interface heroProp {
    subtitle: string;
    changeSubtitle: () => void; 
    bgColor: string;
}
export default function Hero({ subtitle, changeSubtitle , bgColor}: heroProp) {
    const [counter, setCounter] = useState<number>(0)

    const updateCounter = () => {
        return counter + 1
    }

    return (
        <>
            <section className= {`${bgColor} text-white p-4 mt-8`}>
                <p className="text-center">Hero Component</p>
                <p className="text-red-600">Upload pdf</p>
                <button onClick={changeSubtitle}><PenLine color="blue"/></button>
                <p>{subtitle}</p>
                <button className="text-red-600" onClick={() => setCounter(updateCounter)}>  <ThumbsUp color="blue" /></button>
                <p>{counter}</p>
            </section>
        </>
    )
}