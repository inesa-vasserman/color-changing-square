import Square from "./components/Square.tsx";
import {Component} from 'react';


type State = {
    colorClass: string;
};
class App extends Component<never, State> {

    state: State = {
        colorClass: ""
    }
    render() {
        return (
            <div>
                <>
                    <div className={`filling-canva ${this.state.colorClass}`}>
                    </div>
                    <Square
                        setColorClass={(colorClass) =>
                            this.setState({ colorClass })
                        }
                    />
                </>
            </div>
        );
    }
}

export default App
