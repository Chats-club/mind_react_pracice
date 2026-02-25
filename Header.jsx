import { Button } from "antd";
import "./Header.css";
import logo from "../public/logo.png";
function Header({handleOpen}) {
  return (
    <>
      <div class="flex justify-around pt-3">
        <div class="flex">
          <img className="img" src={logo} alt="search" />
          <input type="text" placeholder="Search Items" />
        </div>
        <Button onClick={handleOpen} type="primary">New Item</Button>
      </div>
    </>
  );
}
export default Header;
