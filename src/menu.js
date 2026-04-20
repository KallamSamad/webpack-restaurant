export function loadMenu() {
  const content = document.getElementById("content");

  const container = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "Menu";

  const item = document.createElement("p");
  item.textContent = "Pizza - £10";

  container.appendChild(title);
  container.appendChild(item);

  content.appendChild(container);
}