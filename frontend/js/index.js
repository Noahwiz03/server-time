import { renderTime } from "./components/time.js";

const content = document.getElementById("content");

document.getElementById("showTimeBtn").addEventListener("click", () =>{
  renderTime(content);
});
