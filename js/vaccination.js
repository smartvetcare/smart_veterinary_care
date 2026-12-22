const vaccinationForm = document.getElementById("vaccinationForm");

const animalName = document.getElementById("animalName");
const ownerName = document.getElementById("ownerName");
const animalType = document.getElementById("animalType");
const reminderType = document.getElementById("reminderType");
const medicineName = document.getElementById("medicineName");
const previousDate = document.getElementById("previousDate");
const dueDate = document.getElementById("dueDate");
const veterinarianName = document.getElementById("veterinarianName");
const notes = document.getElementById("notes");

const vaccinationList = document.getElementById("vaccinationList");
const vaccinationSearch = document.getElementById("vaccinationSearch");
const reminderSummary = document.getElementById("reminderSummary");

const submitButton = document.getElementById("vaccinationSubmitButton");
const cancelButton = document.getElementById("cancelVaccinationEditButton");

let editingIndex = -1;

function getVaccinationRecords() {
    return JSON.parse(localStorage.getItem("vaccinationRecords")) || [];
}

function saveVaccinationRecords(records) {
    localStorage.setItem("vaccinationRecords", JSON.stringify(records));
}

function getDateStatus(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(date + "T00:00:00");
    const difference = Math.ceil(
        (due - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Overdue";
    if (difference === 0) return "Due Today";
    if (difference <= 7) return "Due Soon";

    return "Upcoming";
}

function displayReminders() {
    const records = getVaccinationRecords();

    const overdue = records.filter(r => getDateStatus(r.dueDate) === "Overdue");
    const today = records.filter(r => getDateStatus(r.dueDate) === "Due Today");
    const soon = records.filter(r => getDateStatus(r.dueDate) === "Due Soon");

    reminderSummary.innerHTML = `
        <p>🔴 Overdue Reminders: <strong>${overdue.length}</strong></p>
        <p>🟠 Due Today: <strong>${today.length}</strong></p>
        <p>🟡 Due Within 7 Days: <strong>${soon.length}</strong></p>
    `;
}

function displayVaccinationRecords() {
    const records = getVaccinationRecords();

    const searchText = vaccinationSearch.value.toLowerCase().trim();

    const filteredRecords = records.filter(record =>
        record.animalName.toLowerCase().includes(searchText) ||
        record.ownerName.toLowerCase().includes(searchText) ||
        record.medicineName.toLowerCase().includes(searchText)
    );

    vaccinationList.innerHTML = "";

    if (filteredRecords.length === 0) {
        vaccinationList.textContent = "No vaccination records found.";
        return;
    }

    filteredRecords.forEach(record => {
        const status = getDateStatus(record.dueDate);

        const card = document.createElement("div");
        card.className = "welcome";

        const details = document.createElement("div");

        const lines = [
            `Animal: ${record.animalName}`,
            `Owner: ${record.ownerName}`,
            `Animal Type: ${record.animalType}`,
            `Reminder Type: ${record.reminderType}`,
            `Vaccine / Medicine: ${record.medicineName}`,
            `Previous Date: ${record.previousDate}`,
            `Next Due Date: ${record.dueDate}`,
            `Veterinarian: ${record.veterinarianName || "Not specified"}`,
            `Notes: ${record.notes || "None"}`,
            `Status: ${status}`
        ];

        lines.forEach(line => {
            const p = document.createElement("p");
            p.textContent = line;
            details.appendChild(p);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", () => {
            editVaccinationRecord(record.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            deleteVaccinationRecord(record.id);
        });

        card.appendChild(details);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        vaccinationList.appendChild(card);
    });
}

vaccinationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (previousDate.value > dueDate.value) {
        alert("Next due date cannot be earlier than previous date.");
        return;
    }

    const records = getVaccinationRecords();

    const record = {
        id: editingIndex === -1
            ? Date.now().toString()
            : records.find(r => r.id === editingIndex)?.id,

        animalName: animalName.value.trim(),
        ownerName: ownerName.value.trim(),
        animalType: animalType.value.trim(),
        reminderType: reminderType.value,
        medicineName: medicineName.value.trim(),
        previousDate: previousDate.value,
        dueDate: dueDate.value,
        veterinarianName: veterinarianName.value.trim(),
        notes: notes.value.trim()
    };

    if (editingIndex === -1) {
        records.push(record);
        alert("Vaccination record saved successfully!");
    } else {
        const index = records.findIndex(r => r.id === editingIndex);

        if (index !== -1) {
            records[index] = record;
        }

        alert("Vaccination record updated successfully!");
    }

    saveVaccinationRecords(records);

    vaccinationForm.reset();
    editingIndex = -1;

    submitButton.textContent = "Save Record";
    cancelButton.style.display = "none";

    displayVaccinationRecords();
    displayReminders();
});

function editVaccinationRecord(id) {
    const records = getVaccinationRecords();
    const record = records.find(r => r.id === id);

    if (!record) return;

    animalName.value = record.animalName;
    ownerName.value = record.ownerName;
    animalType.value = record.animalType;
    reminderType.value = record.reminderType;
    medicineName.value = record.medicineName;
    previousDate.value = record.previousDate;
    dueDate.value = record.dueDate;
    veterinarianName.value = record.veterinarianName;
    notes.value = record.notes;

    editingIndex = id;

    submitButton.textContent = "Update Record";
    cancelButton.style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteVaccinationRecord(id) {
    if (!confirm("Are you sure you want to delete this record?")) {
        return;
    }

    const records = getVaccinationRecords().filter(r => r.id !== id);

    saveVaccinationRecords(records);

    displayVaccinationRecords();
    displayReminders();

    alert("Record deleted successfully!");
}

cancelButton.addEventListener("click", function() {
    vaccinationForm.reset();

    editingIndex = -1;

    submitButton.textContent = "Save Record";
    cancelButton.style.display = "none";
});

vaccinationSearch.addEventListener("input", displayVaccinationRecords);

displayVaccinationRecords();
displayReminders();