/*
The first step we ever do is if the file was js we change it to .tsx


*/
//Code 01:
import React from 'react';

//Define the shape ofhe props that will be passed to greetigns component using interface
interface GreetingsProps {
    name: string;
}

//type  the destructured props in the function parameter
const Greetings = ({ name }: GreetingsProps) => {
    return <div>Hello, {name}!</div>;
};

export default Greetings;