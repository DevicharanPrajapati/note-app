

// 1. Load notes from localStorage when page starts
let notes = JSON.parse(localStorage.getItem("notes")) || [];
// track which note is being edited
let editIndex = null;
// 2. Show saved notes immediately
displayCards();

// Buttons
let addBtn = document.querySelector(".add-notes-btn");
let myNotesBtn = document.querySelector(".my-notes-btn");

// Sections
let addSection = document.querySelector("#add-section");
let displaySection = document.querySelector("#display-box");

// Hide display box initially
displaySection.style.display = "none";

addBtn.addEventListener("click", () => {
  addSection.style.display = "block";
  displaySection.style.display = "none";
});

myNotesBtn.addEventListener("click", () => {
  addSection.style.display = "none";
  displaySection.style.display = "block";
});

// Submit button
let button = document.querySelector(".submit-btn");
button.addEventListener("click", () => {

  let topicName = document.querySelector(".topic").value;
  let topicConcept = document.querySelector(".concept").value;
  let topicQues = document.querySelector(".question").value;
  let topicAns = document.querySelector(".answer").value;
  let topicPoints = document.querySelector(".points").value;

  if (!topicName.trim()) return alert("Topic name cannot be empty!");
  if (!topicConcept.trim()) return alert("Topic Concept cannot be empty!");

  // ✅ STEP 1: Create the note FIRST
  let newNote = {
    topicName,
    topicConcept,
    topicQues,
    topicAns,
    topicPoints,
  };

  // ✅ STEP 2: Add or Edit
  if (editIndex === null) {
    // add new
    notes.push(newNote);
  } else {
    // update old
    notes[editIndex] = newNote;
    editIndex = null;
    document.querySelector(".submit-btn").value = "Add";
  }

  // Save
  localStorage.setItem("notes", JSON.stringify(notes));

  // Refresh UI
  displayCards();

  // Clear input fields
  document.querySelector(".topic").value = "";
  document.querySelector(".concept").value = "";
  document.querySelector(".question").value = "";
  document.querySelector(".answer").value = "";
  document.querySelector(".points").value = "";

  // Switch to My Notes page
  myNotesBtn.click();
});


// Display cards function
function displayCards() {
  let container = document.querySelector("#display-box");

  container.innerHTML = ""; // clear old notes

  notes.forEach((note, index) => {
    let card = `
      <div class="note-card">
        <h3>Topic Name: ${note.topicName}</h3>
        <p>Topic Concept: ${note.topicConcept}</p>
        ${note.topicQues ? `<h4>Question: ${note.topicQues}</h4>` : ""}
        ${note.topicAns ? `<p>Answer: ${note.topicAns}</p>` : ""}
        ${note.topicPoints ? `<p>Important: ${note.topicPoints}</p>` : ""}
        <button onclick="editNote(${index})">Edit</button>
        <button onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    container.innerHTML += card;
    
  });
}

// Delete note
function deleteNote(index) {
  // if user was editing this same note, cancel edit mode
  if (editIndex === index) {
    editIndex = null;
    // reset submit button text back to Add
    document.querySelector(".submit-btn").value = "Add";
    // clear the form fields
    document.querySelector(".topic").value = "";
    document.querySelector(".concept").value = "";
    document.querySelector(".question").value = "";
    document.querySelector(".answer").value = "";
    document.querySelector(".points").value = "";
  } else if (editIndex !== null && index < editIndex) {
    // if deleting earlier note, shift editIndex left by 1
    editIndex = editIndex - 1;
  }

  notes.splice(index, 1); // remove note

  // persist change and refresh UI
  localStorage.setItem("notes", JSON.stringify(notes));
  displayCards();
}


function editNote(index) {
  // save index so submit handler knows we are editing
  editIndex = index;

  // fill the form fields with the selected note's data
  document.querySelector(".topic").value = notes[index].topicName || "";
  document.querySelector(".concept").value = notes[index].topicConcept || "";
  document.querySelector(".question").value = notes[index].topicQues || "";
  document.querySelector(".answer").value = notes[index].topicAns || "";
  document.querySelector(".points").value = notes[index].topicPoints || "";

  // switch to Add Notes section so user can edit
  addBtn.click();

  // change submit button text to show "Save Changes"
  // your submit is an <input type="submit"> so change .value
  document.querySelector(".submit-btn").value = "Save Changes";
}
