import React, { useContext } from 'react';
import { TestContext } from './testContext';
import Item from './Item';

const TimeList = () => {
    const context = useContext(TestContext);

    return (
        <div className="time-list-container">
            {context.timeArr.map((c) => (
                <Item key={Math.random()}>{c}</Item>
            ))}
        </div>
    );
}

export default TimeList;
