const input = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const list = document.getElementById("shoppingList");


addButton.addEventListener("click", function () {
  const itemText = input.value.trim(); 

  if (itemText === "") return; //prevents empty strings being added to the list.

  // Create a new list item
  const ul = document.createElement("ul");

  // Create span for item text
  const span = document.createElement("span");
  span.textContent = itemText;

  // Remove button
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";

  removeButton.addEventListener("click", function () {
    ul.remove();
  });

  // Edit button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";

  editButton.addEventListener("click", function () {
    if (editButton.textContent === "Edit") {
      // Replaces text with input field
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = span.textContent;

      ul.replaceChild(editInput, span);
      editButton.textContent = "Save";

    } else {
      const editInput = ul.querySelector("input");
      span.textContent = editInput.value;

      ul.replaceChild(span, editInput);
      editButton.textContent = "Edit";
    }
  });

  // Adding everything to ul
  ul.appendChild(span);
  ul.appendChild(removeButton);
  ul.appendChild(editButton);

  // Add ul to page
  list.appendChild(ul);

  // Clear input after saving
  input.value = "";
});