import { ThumbsUp, PenLine } from "lucide-react";


interface heroProp {
    subtitle: string;
    changeSubtitle: () => void; 
    bgColor: string;
    updateCounter: () => void;
    counter: number; 
    setCounter: (value: number) => void;
}
export default function Hero({ subtitle, changeSubtitle , bgColor, updateCounter, counter, setCounter}: heroProp) {

 
    return (
        <>
            <section className= {`${bgColor} text-white p-4 mt-8`}>
                <p className="text-center">Hero Component</p>
                <p className="text-red-600">Upload pdf</p>
                <button onClick={changeSubtitle}><PenLine color="blue"/></button>
                <p>{subtitle}</p>
                <button className="text-red-600" onClick={updateCounter}>  <ThumbsUp color="blue" /></button>
                <p>{counter}</p>
            </section>
        </>
    )
}