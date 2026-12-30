import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase.js";
import "./style.css";

const list = document.querySelector("#projects");

async function loadProjects() {
  try {
    const snapshot = await getDocs(collection(db, "projects"));
    list.textContent = snapshot.empty ? "No projects yet." : "";
    snapshot.forEach((doc) => {
      const { title, description, link } = doc.data();
      const item = document.createElement("article");
      const h3 = document.createElement("h3");
      const p = document.createElement("p");
      const a = document.createElement("a");
      h3.textContent = title;
      p.textContent = description;
      a.textContent = "View project";
      a.href = link;
      item.append(h3, p, a);
      list.append(item);
    });
  } catch (error) {
    console.error(error);
    list.textContent = "Could not load projects. Please refresh.";
  }
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    await addDoc(collection(db, "messages"), {
      ...Object.fromEntries(new FormData(form)),
      createdAt: serverTimestamp(),
    });
    form.reset();
    status.textContent = "Message sent.";
  } catch (error) {
    console.error(error);
    status.textContent = "Message not sent. Please try again.";
  }
  button.disabled = false;
});

loadProjects();
