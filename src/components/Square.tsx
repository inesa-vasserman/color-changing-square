
type Props = {
    setColorClass: (colorClass: string) => void;
};

import {Component} from 'react';

export default class Square extends Component<Props, never> {

    colors = ["red", "blue", "green", "yellow"];

    render() {
        return (
            <div className="canva">
                <div className="square-container">
                    {this.colors.map((color) => (
                        <button
                            key={color}
                            type="button"
                            name={color}
                            className={`${color}-button`}
                            onClick={() => this.props.setColorClass(`${color}-button`)}
                        />
                    ))}
                </div>

            </div>
        );
    }
}