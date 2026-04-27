import React from "react";
import { Rnd } from "react-rnd";
import "./MacWindow.scss";

const MacWindow = ({ children, width="40vw", height="40vh", windowName, setWindowsState}) => {
  return (
    <Rnd 
    default={{
      width: width,
      height: height,
      x: 300,
      y: 100,
    }}>
      <div className="window">
        <div className="nav">
            <div className="dots">
                <div onClick={()=>{setWindowsState((state)=>({...state, [windowName]: false}))}} className="red dot"></div>
                <div className="yellow dot"></div>
                <div className="green dot"></div>
            </div>
            <div className="title">My Mac Window</div>
        </div>
        <div className="main-content">
            {children}
        </div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
