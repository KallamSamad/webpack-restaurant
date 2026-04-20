export function loadContact() {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "Contact Us";

  const info = document.createElement("p");
  info.textContent = "Phone: 01234 567890";

  container.appendChild(title);
  container.appendChild(info);

  content.appendChild(container);
}