/*
Same with the other, we change the file name to .tsx 

*/

import React, { Component } from 'react';

// we use an empty object type because the counter doesn't accept external props
interface CounterProps {}

// We define the shape ofo component state
interface CounterState {
  count: number;
}

//We pass Props and State generics to Component so we type 'this.state'
class Counter extends Component<CounterProps, CounterState> {

    // we initialize the state to match the CounterState interface

    state: CounterState = {
        count: 0,
    };

    // we use an arrow function to bind 'this' to the component instance
    increment = (): void => {
        this.setState({ count: this.state.count + 1 });
    };

    // we use the render method to return JSX
    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

export default Counter;