import { useState } from "react";
import Submit from "./Submit";

export default function Loan() {
  const [valueInput, setValueInput] = useState({
    name: "",
    phone: "",
    age: "",
    check: false,
    select: "",
  });

  const isNotFormat =
    valueInput.name === "" || valueInput.age === "" || valueInput.phone === ""; // for checking inputs value

  const [show, setShow] = useState(false); // for show component
  const [eror, setEror] = useState(null); // for eror message

  function handleFormSubmit(e) {
    // handle form cases
    setEror(null);
    e.preventDefault();
    if (isNotFormat) {
      return;
    } else if (valueInput.age < 10 || valueInput.age > 50) {
      setEror("age is not allowed");
      setShow(true);
    } else if (valueInput.phone.length < 8 || valueInput.phone.length > 12) {
      setEror("number format incorect");
      setShow(true);
    }
    setShow(true);
  }

  return (
    <div
      onClick={() => {
        if (show === true) {
          setShow(false);
        }
      }}
    >
      <form
        style={{
          width: "800px",
          height: "400px",
          backgroundColor: "darkblue",
          margin: "0px auto",
          borderRadius: "12px",
          boxShadow: "0px 0px 8px black",
          padding: "15px",
        }}
      >
        <h2 style={{ color: "white" }}>Requesting a Loan</h2>
        <hr></hr>
        <label style={{ color: "white", fontSize: "14px" }}>Name</label>
        <input
          onChange={(e) => {
            setValueInput({ ...valueInput, name: e.target.value });
          }}
          value={valueInput.name}
          style={{ display: "block", width: "100%", outline: "none" }}
          placeholder="Enter your name"
        ></input>
        <label style={{ color: "white", fontSize: "14px" }}>Phone</label>
        <input
          onChange={(e) => {
            setValueInput({ ...valueInput, phone: e.target.value });
          }}
          value={valueInput.phone}
          style={{ display: "block", width: "100%", outline: "none" }}
          placeholder="number"
          type="tel"
        ></input>
        <label style={{ color: "white", fontSize: "14px" }}>Age</label>
        <input
          onChange={(e) => {
            setValueInput({ ...valueInput, age: e.target.value });
          }}
          value={valueInput.age}
          style={{ display: "block", width: "100%", outline: "none" }}
          placeholder="Age"
        ></input>
        <p style={{ color: "white" }}>Are you an employee?</p>
        <input
          onChange={(e) => {
            setValueInput({ ...valueInput, check: e.target.checked });
          }}
          value={valueInput.check}
          type="checkbox"
          style={{ marginBottom: "15px", width: "100px", height: "20px" }}
        ></input>
        <br></br>
        <label style={{ color: "white", fontSize: "14px" }}>Salary</label>
        <select
          onChange={(e) => {
            setValueInput({ ...valueInput, select: e.target.value });
          }}
          value={valueInput.select}
          style={{ display: "block", width: "100%", outline: "none" }}
        >
          <option>less than 500$</option>
          <option>Between 500$ & 2000$</option>
          <option>above 2000$</option>
        </select>
        <input
          onClick={(e) => {
            handleFormSubmit(e);
          }}
          type="submit"
          style={{
            marginTop: "30px",
            borderRadius: "6px",
            color: "white",
            padding: "8px 12px",
            border: "none",
            backgroundColor: !isNotFormat ? "red" : "gray",
            cursor: "pointer",
            transitionDuration: "0.5s",
          }}
        ></input>
      </form>
      {<Submit eror={eror} isShow={show} />}
    </div>
  );
}
