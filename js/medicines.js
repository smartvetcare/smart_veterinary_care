const medicineForm = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");
const medicineSearch = document.getElementById("medicineSearch");
const submitButton = document.getElementById("medicineSubmitButton");
const cancelButton = document.getElementById("cancelMedicineEditButton");

let editingIndex = -1;

function displayMedicines() {

    const medicines =
        JSON.parse(localStorage.getItem("medicines")) || [];

    const searchText = medicineSearch.value.toLowerCase().trim();

    medicineList.innerHTML = "";

    const filteredMedicines = medicines
        .map((medicine, index) => ({ medicine, index }))
        .filter(({ medicine }) =>
            (medicine.name || "").toLowerCase().includes(searchText) ||
            (medicine.type || "").toLowerCase().includes(searchText) ||
            (medicine.manufacturer || "").toLowerCase().includes(searchText)
        );

    if (filteredMedicines.length === 0) {
        medicineList.textContent = searchText
            ? "No matching medicines found."
            : "No medicines added yet.";
        return;
    }

    filteredMedicines.forEach(({ medicine, index }) => {

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");

        heading.textContent = "💊 " + medicine.name;

        details.textContent =
            `Type: ${medicine.type} | Quantity: ${medicine.quantity} | Price: ₹${medicine.price} | Expiry: ${medicine.expiry} | Manufacturer: ${medicine.manufacturer}`;

        // Edit Button
        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {

            const inputs = medicineForm.querySelectorAll("input");

            inputs[0].value = medicine.name || "";
            inputs[1].value = medicine.type || "";
            inputs[2].value = medicine.quantity || "";
            inputs[3].value = medicine.price || "";
            inputs[4].value = medicine.expiry || "";
            inputs[5].value = medicine.manufacturer || "";

            editingIndex = index;

            submitButton.textContent = "Update Medicine";
            cancelButton.style.display = "inline-block";

            medicineForm.scrollIntoView({ behavior: "smooth" });
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {

            if (!confirm("Are you sure you want to delete this medicine?")) {
                return;
            }

            const allMedicines =
                JSON.parse(localStorage.getItem("medicines")) || [];

            allMedicines.splice(index, 1);

            localStorage.setItem(
                "medicines",
                JSON.stringify(allMedicines)
            );

            resetMedicineForm();
            displayMedicines();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        medicineList.appendChild(item);
    });
}

// Reset Form
function resetMedicineForm() {

    medicineForm.reset();

    editingIndex = -1;

    submitButton.textContent = "Add Medicine";
    cancelButton.style.display = "none";
}

// Add and Update Medicine
medicineForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = medicineForm.querySelectorAll("input");

    const medicine = {
        name: inputs[0].value.trim(),
        type: inputs[1].value.trim(),
        quantity: inputs[2].value,
        price: inputs[3].value,
        expiry: inputs[4].value,
        manufacturer: inputs[5].value.trim()
    };

    const medicines =
        JSON.parse(localStorage.getItem("medicines")) || [];

    if (editingIndex === -1) {

        medicines.push(medicine);

        alert("Medicine added successfully!");

    } else {

        medicines[editingIndex] = medicine;

        alert("Medicine updated successfully!");
    }

    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );

    resetMedicineForm();
    displayMedicines();
});

// Cancel Edit
cancelButton.addEventListener("click", resetMedicineForm);

// Search Medicine
medicineSearch.addEventListener("input", displayMedicines);

// Display Medicines
displayMedicines();