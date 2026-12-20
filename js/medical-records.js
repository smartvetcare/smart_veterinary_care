const medicalForm = document.getElementById("medicalForm");
const medicalSearch = document.getElementById("medicalSearch");
const medicalRecordList = document.getElementById("medicalRecordList");
const submitButton = document.getElementById("medicalSubmitButton");
const cancelButton = document.getElementById("cancelMedicalEditButton");

let editingIndex = -1;

function displayMedicalRecords() {

    const records =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    const searchText = medicalSearch.value.toLowerCase().trim();

    medicalRecordList.innerHTML = "";

    const filteredRecords = records
        .map((record, index) => ({ record, index }))
        .filter(({ record }) =>
            (record.animal || "").toLowerCase().includes(searchText) ||
            (record.owner || "").toLowerCase().includes(searchText) ||
            (record.doctor || "").toLowerCase().includes(searchText)
        );

    if (filteredRecords.length === 0) {
        medicalRecordList.textContent = searchText
            ? "No matching medical records found."
            : "No medical records available yet.";
        return;
    }

    filteredRecords.forEach(({ record, index }) => {

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");

        heading.textContent = "🐾 " + record.animal;

        details.textContent =
            `Owner: ${record.owner} | Veterinarian: ${record.doctor} | Date: ${record.date} | Diagnosis: ${record.diagnosis} | Treatment: ${record.treatment} | Medicine: ${record.medicine}`;

        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {

            const inputs = medicalForm.querySelectorAll("input");

            inputs[0].value = record.animal || "";
            inputs[1].value = record.owner || "";
            inputs[2].value = record.doctor || "";
            inputs[3].value = record.date || "";
            inputs[4].value = record.diagnosis || "";
            inputs[5].value = record.treatment || "";
            inputs[6].value = record.medicine || "";

            editingIndex = index;

            submitButton.textContent = "Update Medical Record";
            cancelButton.style.display = "inline-block";

            medicalForm.scrollIntoView({ behavior: "smooth" });
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {

            if (!confirm("Are you sure you want to delete this medical record?")) {
                return;
            }

            const allRecords =
                JSON.parse(localStorage.getItem("medicalRecords")) || [];

            allRecords.splice(index, 1);

            localStorage.setItem(
                "medicalRecords",
                JSON.stringify(allRecords)
            );

            resetMedicalForm();
            displayMedicalRecords();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        medicalRecordList.appendChild(item);
    });
}

function resetMedicalForm() {

    medicalForm.reset();

    editingIndex = -1;

    submitButton.textContent = "Save Medical Record";
    cancelButton.style.display = "none";
}

medicalForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = medicalForm.querySelectorAll("input");

    const record = {
        animal: inputs[0].value.trim(),
        owner: inputs[1].value.trim(),
        doctor: inputs[2].value.trim(),
        date: inputs[3].value,
        diagnosis: inputs[4].value.trim(),
        treatment: inputs[5].value.trim(),
        medicine: inputs[6].value.trim()
    };

    const records =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    if (editingIndex === -1) {

        records.push(record);
        alert("Medical record saved successfully!");

    } else {

        records[editingIndex] = record;
        alert("Medical record updated successfully!");
    }

    localStorage.setItem(
        "medicalRecords",
        JSON.stringify(records)
    );

    resetMedicalForm();
    displayMedicalRecords();
});

cancelButton.addEventListener("click", resetMedicalForm);

medicalSearch.addEventListener("input", displayMedicalRecords);

displayMedicalRecords();