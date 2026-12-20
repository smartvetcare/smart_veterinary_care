const doctorForm = document.getElementById("doctorForm");
const doctorList = document.getElementById("doctorList");
const doctorSearch = document.getElementById("doctorSearch");
const submitButton = document.getElementById("doctorSubmitButton");
const cancelButton = document.getElementById("cancelDoctorEditButton");

let editingIndex = -1;


// Display and search veterinarians
function displayDoctors() {

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    const searchText = doctorSearch.value.toLowerCase().trim();

    doctorList.innerHTML = "";

    const filteredDoctors = doctors
        .map((doctor, index) => ({ doctor, index }))
        .filter(({ doctor }) =>
            (doctor.name || "").toLowerCase().includes(searchText) ||
            (doctor.specialization || "").toLowerCase().includes(searchText)
        );

    if (filteredDoctors.length === 0) {
        doctorList.textContent = searchText
            ? "No matching veterinarians found."
            : "No veterinarians registered yet.";
        return;
    }

    filteredDoctors.forEach(({ doctor, index }) => {

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");

        heading.textContent = "👨‍⚕️ " + doctor.name;

        details.textContent =
            `Age: ${doctor.age} | Specialization: ${doctor.specialization} | Qualification: ${doctor.qualification} | Contact: ${doctor.contact} | Email: ${doctor.email}`;

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {

            const inputs = doctorForm.querySelectorAll("input");

            inputs[0].value = doctor.name || "";
            inputs[1].value = doctor.age || "";
            inputs[2].value = doctor.specialization || "";
            inputs[3].value = doctor.qualification || "";
            inputs[4].value = doctor.contact || "";
            inputs[5].value = doctor.email || "";

            editingIndex = index;

            submitButton.textContent = "Update Veterinarian";
            cancelButton.style.display = "inline-block";

            doctorForm.scrollIntoView({ behavior: "smooth" });
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {

            if (!confirm("Are you sure you want to delete this veterinarian?")) {
                return;
            }

            const allDoctors =
                JSON.parse(localStorage.getItem("doctors")) || [];

            allDoctors.splice(index, 1);

            localStorage.setItem("doctors", JSON.stringify(allDoctors));

            if (editingIndex === index) {
                resetDoctorForm();
            }

            displayDoctors();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        doctorList.appendChild(item);
    });
}


// Reset form
function resetDoctorForm() {

    doctorForm.reset();

    editingIndex = -1;

    submitButton.textContent = "Register Veterinarian";
    cancelButton.style.display = "none";
}


// Register or update veterinarian
doctorForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = doctorForm.querySelectorAll("input");

    const doctor = {
        name: inputs[0].value.trim(),
        age: inputs[1].value,
        specialization: inputs[2].value.trim(),
        qualification: inputs[3].value.trim(),
        contact: inputs[4].value.trim(),
        email: inputs[5].value.trim()
    };

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    if (editingIndex === -1) {

        doctors.push(doctor);
        alert("Veterinarian registered successfully!");

    } else {

        doctors[editingIndex] = doctor;
        alert("Veterinarian details updated successfully!");
    }

    localStorage.setItem("doctors", JSON.stringify(doctors));

    resetDoctorForm();
    displayDoctors();
});


// Cancel editing
cancelButton.addEventListener("click", resetDoctorForm);


// Search veterinarians
doctorSearch.addEventListener("input", displayDoctors);


// Display saved veterinarians
displayDoctors();