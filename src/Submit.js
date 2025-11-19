import "./style.css";

export default function Submit({ eror = null, isShow }) {
  if (isShow) {
    // control the compontent shown
    return (
      <div className="model">
        <div
          style={{
            width: "600px",
            padding: "10px",
            backgroundColor: "white",
            border: "1px solid darkblue",
            borderRadius: "8px",
          }}
        >
          <h1 style={{ color: eror != null ? "red" : "green" }}>
            {eror != null ? eror : "validation is done"}
          </h1>
        </div>
      </div>
    );
  }
}
