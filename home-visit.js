const homeVisitForm = document.getElementById("homeVisitForm");

const ownerName = document.getElementById("ownerName");
const contactNumber = document.getElementById("contactNumber");
const animalName = document.getElementById("animalName");
const animalType = document.getElementById("animalType");
const homeAddress = document.getElementById("homeAddress");
const visitDate = document.getElementById("visitDate");
const visitTime = document.getElementById("visitTime");
const visitPriority = document.getElementById("visitPriority");
const visitReason = document.getElementById("visitReason");

const homeVisitList = document.getElementById("homeVisitList");
const homeVisitSearch = document.getElementById("homeVisitSearch");

const submitButton = document.getElementById("homeVisitSubmitButton");
const cancelButton = document.getElementById("cancelHomeVisitEditButton");

let editingId = null;

function getHomeVisits() {
    return JSON.parse(localStorage.getItem("homeVisitRequests")) || [];
}

function saveHomeVisits(records) {
    localStorage.setItem("homeVisitRequests", JSON.stringify(records));
}

function displayHomeVisits() {
    const records = getHomeVisits();
    const search = homeVisitSearch.value.toLowerCase().trim();

    const filtered = records.filter(record =>
        record.ownerName.toLowerCase().includes(search) ||
        record.animalName.toLowerCase().includes(search)
    );

    homeVisitList.innerHTML = "";

    if (filtered.length === 0) {
        homeVisitList.textContent = "No home visit requests found.";
        return;
    }

    filtered.forEach(record => {
        const card = document.createElement("div");
        card.className = "welcome";

        const details = [
            `Owner: ${record.ownerName}`,
            `Contact: ${record.contactNumber}`,
            `Animal: ${record.animalName}`,
            `Animal Type: ${record.animalType}`,
            `Address: ${record.homeAddress}`,
            `Visit Date: ${record.visitDate}`,
            `Visit Time: ${record.visitTime}`,
            `Priority: ${record.visitPriority}`,
            `Reason: ${record.visitReason}`,
            `Status: ${record.status}`
        ];

        details.forEach(detail => {
            const p = document.createElement("p");
            p.textContent = detail;
            card.appendChild(p);
        });

        const statusLabel = document.createElement("label");
        statusLabel.textContent = "Update Booking Status: ";
        const statusSelect = document.createElement("select");

        ["Pending", "Accepted", "Completed", "Cancelled"].forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value = record.status;

        statusSelect.addEventListener("change", function() {
            updateStatus(record.id, statusSelect.value);
        });

        card.appendChild(statusLabel);
        card.appendChild(statusSelect);

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editHomeVisit(record.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteHomeVisit(record.id));

        card.appendChild(editButton);
        card.appendChild(deleteButton);

        homeVisitList.appendChild(card);
    });
}

homeVisitForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedDate = new Date(visitDate.value + "T00:00:00");

    if (selectedDate < new Date(new Date().toDateString())) {
        alert("Please select today or a future date.");
        return;
    }

    const records = getHomeVisits();

    const record = {
        id: editingId || Date.now().toString(),
        ownerName: ownerName.value.trim(),
        contactNumber: contactNumber.value.trim(),
        animalName: animalName.value.trim(),
        animalType: animalType.value.trim(),
        homeAddress: homeAddress.value.trim(),
        visitDate: visitDate.value,
        visitTime: visitTime.value,
        visitPriority: visitPriority.value,
        visitReason: visitReason.value.trim(),
        status: "Pending"
    };

    if (editingId) {
        const index = records.findIndex(r => r.id === editingId);

        if (index !== -1) {
            record.status = records[index].status;
            records[index] = record;
        }

        alert("Home visit request updated successfully!");
    } else {
        records.push(record);
        alert("Home visit request submitted successfully!");
    }

    saveHomeVisits(records);

    homeVisitForm.reset();
    editingId = null;

    submitButton.textContent = "Book Home Visit";
    cancelButton.style.display = "none";

    displayHomeVisits();
});

function editHomeVisit(id) {
    const record = getHomeVisits().find(r => r.id === id);

    if (!record) return;

    ownerName.value = record.ownerName;
    contactNumber.value = record.contactNumber;
    animalName.value = record.animalName;
    animalType.value = record.animalType;
    homeAddress.value = record.homeAddress;
    visitDate.value = record.visitDate;
    visitTime.value = record.visitTime;
    visitPriority.value = record.visitPriority;
    visitReason.value = record.visitReason;

    editingId = id;

    submitButton.textContent = "Update Home Visit";
    cancelButton.style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateStatus(id, status) {
    const records = getHomeVisits();
    const record = records.find(r => r.id === id);

    if (!record) return;

    record.status = status;
    saveHomeVisits(records);

    displayHomeVisits();
    alert("Booking status updated successfully!");
}

function deleteHomeVisit(id) {
    if (!confirm("Are you sure you want to delete this request?")) {
        return;
    }

    const records = getHomeVisits().filter(r => r.id !== id);

    saveHomeVisits(records);
    displayHomeVisits();

    alert("Home visit request deleted successfully!");
}

cancelButton.addEventListener("click", function() {
    homeVisitForm.reset();
    editingId = null;

    submitButton.textContent = "Book Home Visit";
    cancelButton.style.display = "none";
});

homeVisitSearch.addEventListener("input", displayHomeVisits);

displayHomeVisits();