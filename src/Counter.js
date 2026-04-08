import { useState } from "react"

function Counter() {
    var [num, setnum] = useState(0)
    const [state, setstate] = useState(false)

    function handleInc() {
        setnum(++num)
        setstate(false)
    }
    function handleDec() {
        if (num > 0) {
            setnum(--num)
            setstate(false)

        } else {
            setnum(0)
            setstate(true)

        }

    }
    function handleReset() {
        setnum(0)
        setstate(false)
    }


    return (
        <div className="container">
            <h1 >Counter</h1>
            <h1>{num}</h1>
            <p style={{ display: state ? "block" : "none" }}>Minimum Limit Reached</p>
            <div>
                <button onClick={handleInc}>Inc</button>
                <button onClick={handleReset}>Reset</button>
                <button onClick={handleDec}>Dec</button>
            </div>

        </div>
    )
}
export default Counter