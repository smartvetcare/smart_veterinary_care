const billForm = document.getElementById("billingForm");
const billList = document.getElementById("billList");
const billSearch = document.getElementById("billSearch");
const billTotal = document.getElementById("billTotal");
const submitButton = document.getElementById("billSubmitButton");
const cancelButton = document.getElementById("cancelBillEditButton");

let editingIndex = -1;

// Calculate total amount
function calculateTotal() {

    const inputs = billForm.querySelectorAll("input");

    const consultation = Number(inputs[2].value) || 0;
    const medicine = Number(inputs[3].value) || 0;
    const other = Number(inputs[4].value) || 0;

    const total = consultation + medicine + other;

    billTotal.textContent = total.toFixed(2);
}

// Display all bills
function displayBills() {

    const bills = JSON.parse(localStorage.getItem("bills")) || [];

    const searchText = billSearch.value.toLowerCase().trim();

    billList.innerHTML = "";

    const filteredBills = bills
        .map((bill, index) => ({ bill, index }))
        .filter(({ bill }) =>
            (bill.owner || "").toLowerCase().includes(searchText) ||
            (bill.animal || "").toLowerCase().includes(searchText)
        );

    if (filteredBills.length === 0) {
        billList.textContent = searchText
            ? "No matching bills found."
            : "No bills generated yet.";
        return;
    }

    filteredBills.forEach(({ bill, index }) => {

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");

        heading.textContent = "🧾 Bill - " + bill.animal;

        details.textContent =
            `Owner: ${bill.owner} | Animal: ${bill.animal} | Consultation: ₹${bill.consultation} | Medicine: ₹${bill.medicine} | Other: ₹${bill.other} | Total: ₹${bill.total} | Payment: ${bill.payment}`;

        // Edit Button
        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {

            const inputs = billForm.querySelectorAll("input");

            inputs[0].value = bill.owner || "";
            inputs[1].value = bill.animal || "";
            inputs[2].value = bill.consultation || 0;
            inputs[3].value = bill.medicine || 0;
            inputs[4].value = bill.other || 0;

            billForm.querySelector("select").value = bill.payment || "";

            editingIndex = index;

            calculateTotal();

            submitButton.textContent = "Update Bill";
            cancelButton.style.display = "inline-block";

            billForm.scrollIntoView({ behavior: "smooth" });
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {

            if (!confirm("Are you sure you want to delete this bill?")) {
                return;
            }

            const allBills =
                JSON.parse(localStorage.getItem("bills")) || [];

            allBills.splice(index, 1);

            localStorage.setItem("bills", JSON.stringify(allBills));

            resetBillForm();
            displayBills();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        billList.appendChild(item);
    });
}

// Reset form
function resetBillForm() {

    billForm.reset();

    editingIndex = -1;

    submitButton.textContent = "Generate Bill";
    cancelButton.style.display = "none";

    billTotal.textContent = "0.00";
}

// Generate or update bill
billForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = billForm.querySelectorAll("input");

    const consultation = Number(inputs[2].value) || 0;
    const medicine = Number(inputs[3].value) || 0;
    const other = Number(inputs[4].value) || 0;

    const bill = {
        owner: inputs[0].value.trim(),
        animal: inputs[1].value.trim(),
        consultation: consultation,
        medicine: medicine,
        other: other,
        total: consultation + medicine + other,
        payment: billForm.querySelector("select").value
    };

    const bills = JSON.parse(localStorage.getItem("bills")) || [];

    if (editingIndex === -1) {

        bills.push(bill);

        alert("Bill generated successfully! Total: ₹" + bill.total.toFixed(2));

    } else {

        bills[editingIndex] = bill;

        alert("Bill updated successfully! Total: ₹" + bill.total.toFixed(2));
    }

    localStorage.setItem("bills", JSON.stringify(bills));

    resetBillForm();
    displayBills();
});

// Live total calculation
const billInputs = billForm.querySelectorAll("input");

billInputs[2].addEventListener("input", calculateTotal);
billInputs[3].addEventListener("input", calculateTotal);
billInputs[4].addEventListener("input", calculateTotal);

// Cancel editing
cancelButton.addEventListener("click", resetBillForm);

// Search bills
billSearch.addEventListener("input", displayBills);

// Initial display
displayBills();