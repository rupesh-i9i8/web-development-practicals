const form = document.getElementById("registration-form");
const rows = document.getElementById("student-rows");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const erp = document.getElementById("erp").value.trim();
  const course = document.getElementById("course").value;

  if (!name || !erp || !course) {
    confirmation.textContent = "Please enter a name, ERP number and course.";
    return;
  }

  const row = document.createElement("tr");
  [name, erp, course].forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });
  rows.appendChild(row);
  form.reset();
  confirmation.textContent = "Student added to the list.";
});
