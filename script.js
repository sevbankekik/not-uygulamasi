let notes = [];

const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("noteList");
const count = document.getElementById("noteCount");

function addNote() {
    let text = input.value.trim();

    if (text === "") {
        alert("Boş not eklenemez!");
        return;
    }

    notes.push(text);
    input.value = "";

    renderNotes();
}

function renderNotes() {
    list.innerHTML = "";

    notes.forEach((note, index) => {
        let li = document.createElement("li");
        li.textContent = note;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Sil";

        deleteBtn.onclick = function () {
            notes.splice(index, 1);
            renderNotes();
        };

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    count.textContent = notes.length;
}

addBtn.addEventListener("click", addNote);

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addNote();
    }
});