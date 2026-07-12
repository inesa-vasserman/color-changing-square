import {useState} from "react";


export function Square() {

    const colors = ["red", "blue", "green", "yellow"];

    const [colorClass, setColorClass] = useState("");
    return (
        <div className="canva">
            <div className={`filling-canva ${colorClass}`}>

            </div>
            <div className="square-container">
                {colors.map((color) => (
                    <button
                        key={color}
                        type="button"
                        name={color}
                        className={`${color}-button`}
                        onClick={() => setColorClass(`${color}-button`)}
                    />
                ))}
            </div>

        </div>
    );
}
