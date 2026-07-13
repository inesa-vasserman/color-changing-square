
type Props = {
    setColorClass: React.Dispatch<React.SetStateAction<string>>;
};
export function Square({setColorClass}:Props) {

    const colors = ["red", "blue", "green", "yellow"];

    return (
        <div className="canva">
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
