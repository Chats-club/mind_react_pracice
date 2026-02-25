import { Button } from "antd";
import circum from "../public/circum_edit.png";
import flag from "../public/Icon__Flag.png";
import clock from "../public/Icon__Clock.png";
import clip from "../public/Icon__Paperclip.png";

import "./Component.css";
function Component(props) {
  return (
    <div className="main-container relative flex-col rounded overflow-hidden justify-around ">
      <div className="header flex justify-between items-center">
        <h1>{props.title}</h1>
        <img src={circum} alt="" />
      </div>
      <div className="content">
        <span className="text-[0.6rem] font-bold leading-none">
          {props.discription}
        </span>
        <br />
        <Button type="primary">{props.name}</Button>
      </div>
   
      <div className="footer w-auto flex gap-2 justify-center absolute bottom-0 left-0 border-t-2 border-amber-300">
    
        <img src={clip} alt="" />
        <span>{props.index}</span>
        <img src={flag} alt="" />
        <img src={clock} alt="" />
        <span className="font-bold text-[1rem]">{props.date}</span>
      </div>
    </div>
  );
}
export default Component;
