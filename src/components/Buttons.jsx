import React, { useState } from 'react'
import { useDispatch } from "react-redux";
import { counterActions } from '../store/Counter';
import { useRef } from 'react';
import { privacyAction } from '../store/privacy';

const Buttons = () => {
    const inputRef = useRef("");
    const dispatch = useDispatch();

    const handelIncrement = () => {
        dispatch(counterActions.increment());
    }
    const handelDecrement = () => {
        dispatch(counterActions.decrement());
    }
    const handelAdd = () => {
        dispatch(counterActions.add(inputRef.current.value));
        inputRef.current.value = "";

    }
    const handelSubtract = () => {
        dispatch(counterActions.substact(inputRef.current.value));
        inputRef.current.value = "";
    }

    const handelPrivacy = () => {
        dispatch(privacyAction.toggle());
    }
    return (
        <div>
            <div className="button-group">
                <button
                    className="btn btn-increment"
                    onClick={handelIncrement}
                >
                    Increment
                </button>
                <button
                    className="btn btn-decrement"
                    onClick={handelDecrement}
                >
                    Decrement
                </button>
                <button
                    className="btn btn-privacy"
                    onClick={handelPrivacy}
                >
                    Privacy
                </button>
            </div>
            <div className="input-group">
                <input
                    type="number"
                    className="counter-input"
                    placeholder="Enter value"
                    ref={inputRef}
                />
                <button
                    className="btn btn-add"
                    onClick={handelAdd}
                >
                    Add
                </button>
                <button
                    className="btn btn-subtract"
                    onClick={handelSubtract}
                >
                    Subtract
                </button>
            </div>
        </div>
    )
}

export default Buttons
