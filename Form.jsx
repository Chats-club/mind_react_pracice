import { createPortal } from "react-dom";
import icon from "../public/Featured icon.png";
import "./Form.css";
import { Button } from "antd";
function Form({ handleClose }) {
  return createPortal(
    <div
      className="form w-120 h-120 rounded flex flex-col items-start gap-8"
      style={{
        position: "fixed",
        top: 150,
        left: 600,
        right: 0,
        bottom: 0,
        backgroundColor: "white",
        border: "1px solid blue",
      }}
    >
      <div className="form-header flex justify-between items-center w-full">
        <img className="img-icon" src={icon} alt="" />
        <p
          onClick={handleClose}
          className="w-8 h-8 bg-gray-400 text-black rounded-full flex items-center justify-center text-[0.5rem] font-extrabold"
        >
          X
        </p>
      </div>
      <div
        className="form-body flex flex-col items-start justify-center gap-5"
        style={{ marginLeft: "10px" }}
      >
        <h2 className="font-extrabold">Save tasks</h2>
        <div className="title-end-date flex justify-between items-start gap-20">
          <div className="title flex flex-col w-full">
            <label htmlFor="">Title*</label>
            <input type="text" placeholder="Type title of task" />
          </div>
          <div className="end-date flex flex-col ">
            <label htmlFor="">End Date</label>
            <input style={{ width: "100px" }} type="date" />
          </div>
        </div>
        <span className="text-red-800">Title is required</span>
        <div className="discription-assign flex justify-center gap-12 items-start">
          <div className="discription flex flex-col">
            <label htmlFor="">Discription</label>
            <textarea
              className="w-70 h-15 border border-amber-100 "
              name="discription"
              id="text-area"
            ></textarea>
          </div>
          <div className="assign flex flex-col">
            <label htmlFor="">Assign</label>
            <select name="selection" id="selection">
              <option value="Mindx school">Mindx school</option>
              <option value="Nguyen Van A">Nguyen Van A</option>
              <option value="Trinh Hong M">Trinh Hong M</option>
            </select>
          </div>
        </div>
        <div className="status flex flex-col items-start">
          <label htmlFor="">Status</label>
          <select name="status" id="status">
            <option value="Choose status" selected>
              Choose status
            </option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="form-footer flex gap-12 ">
          <Button type="primary" className="w-50 hover:bg-amber-500">
            Cancel
          </Button>
          <Button type="primary" danger className="w-50 hover:bg-amber-500">
            Save
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
export default Form;
