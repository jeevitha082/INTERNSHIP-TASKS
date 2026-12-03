
import { useEffect } from "react";

function Counter() {

    useEffect(() => {

        console.log("Component Mounted");

        const timer = setInterval(() => {
            console.log("Hello students");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer stopped");
        };

    }, []);

    return (
        <>
            
            <h2>Clock Console</h2>
        </>
    );
}

export default Counter;
