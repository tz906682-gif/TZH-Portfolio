import { collection, getDocs, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { db } from "./firebase.js";

const list = document.querySelector("#projects");

async function loadProjects() {
  try {
    const snapshot = await getDocs(collection(db, "projects"));
    list.textContent = snapshot.empty ? "No projects yet." : "";
    snapshot.forEach((doc) => {
      const { title, description, link, image } = doc.data();
      const item = document.createElement("article");
      const h3 = document.createElement("h3");
      const p = document.createElement("p");
      h3.textContent = title;
      p.textContent = description;
      item.append(h3, p);
      if (image) {
  const img = document.createElement("img");
  img.src = image;
  img.alt = title;
  item.prepend(img);
      }
      if (link) {
        const a = document.createElement("a");
        a.textContent = "View project";
        a.href = link;
        item.append(a);
      }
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
