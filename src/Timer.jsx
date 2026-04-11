import { useContext, useEffect, useRef, useState } from "react";
import { TestContext } from "./testContext";

const Timer = () => {
    const { timeArr, setTimeArr } = useContext(TestContext);
    const [hour, setHour] = useState(0);
    const [minute, setMinute] = useState(0);
    const [second, setSecond] = useState(0);
    const [isStart, setIsStart] = useState(false);
    const intervalRef = useRef(null); // بهتر از useRef استفاده کنیم

    // تعریف توابع با const
    const startInterval = () => {
        if (!isStart) {
            setIsStart(true);

            intervalRef.current = setInterval(() => {
                setSecond(prevSecond => {
                    const newSecond = prevSecond + 1;

                    if (newSecond === 60) {
                        setMinute(prevMinute => {
                            const newMinute = prevMinute + 1;

                            if (newMinute === 60) {
                                setHour(prevHour => prevHour + 1);
                                return 0;
                            }
                            return newMinute;
                        });
                        return 0;
                    }
                    return newSecond;
                });
            }, 1000);
        }
    }

    const stopInterval = () => {
        setIsStart(false);
        clearInterval(intervalRef.current);
        intervalRef.current = null;
    }

    const resetInterval = () => {
        stopInterval(); // بدون this
        setHour(0);
        setMinute(0);
        setSecond(0);
    }

    const handleSaveTime = () => {
        let newTime = `${formatTime(hour)} : ${formatTime(minute)} : ${formatTime(second)}`;
        // console.log(newTime);
        setTimeArr([...timeArr, newTime])

    }

    // پاک کردن interval هنگام unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    const formatTime = (num) => {
        return num < 10 ? "0" + num : num;
    };
    return (
        <>
            <h2 className="timer" onClick={handleSaveTime}>
                {`${formatTime(hour)} : ${formatTime(minute)} : ${formatTime(second)}`}
            </h2>
            <div className="timer-buttons">
                <span className="button-timer button-start" onClick={startInterval}>
                    Start
                </span>

                <span className="button-timer button-stop" onClick={stopInterval}>
                    Stop
                </span>

                <span className="button-timer button-reset" onClick={resetInterval}>
                    Reset
                </span>
            </div>

        </>
    );
}

export default Timer;
