const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notes");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  const textareas = document.querySelectorAll("textarea");
  const data = [];

  textareas.forEach((textarea) => data.push(textarea.value));

  localStorage.setItem("notes", JSON.stringify(data));
}

function createNote(text = "") {
  const note = document.createElement("div");
  note.classList = "note";

  note.innerHTML = `
    <span class="delete">×</span>
    <textarea placeholder="Write note...">${text}</textarea>
  `;

  const textarea = note.querySelector("textarea");
  const deleteBtn = note.querySelector(".delete");

  textarea.addEventListener("input", saveNotes);

  deleteBtn.addEventListener("click", () => {
    note.remove();
    saveNotes();
  });

  notesContainer.appendChild(note);
}

// load saved notes
notes.forEach((note) => createNote(note));

addBtn.addEventListener("click", () => createNote());
