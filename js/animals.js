const animalForm = document.getElementById("animalForm");
const animalList = document.getElementById("animalList");
const animalSearch = document.getElementById("animalSearch");
const submitButton = document.getElementById("animalSubmitButton");
const cancelButton = document.getElementById("cancelEditButton");

let editingIndex = -1;

function displayAnimals() {
    const animals = JSON.parse(localStorage.getItem("animals")) || [];
    const searchText = animalSearch.value.toLowerCase().trim();

    animalList.innerHTML = "";

    const filteredAnimals = animals
        .map((animal, index) => ({ animal, index }))
        .filter(({ animal }) =>
            (animal.name || "").toLowerCase().includes(searchText) ||
            (animal.type || "").toLowerCase().includes(searchText) ||
            (animal.owner || "").toLowerCase().includes(searchText)
        );

    if (filteredAnimals.length === 0) {
        animalList.textContent = searchText
            ? "No matching animals found."
            : "No animals registered yet.";
        return;
    }

    filteredAnimals.forEach(({ animal, index }) => {
        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");

        heading.textContent = "🐾 " + animal.name;

        details.textContent =
            "Type: " + animal.type +
            " | Breed: " + animal.breed +
            " | Age: " + animal.age +
            " | Owner: " + animal.owner +
            " | Contact: " + animal.contact;

        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {
            const inputs = animalForm.querySelectorAll("input");

            inputs[0].value = animal.name || "";
            inputs[1].value = animal.type || "";
            inputs[2].value = animal.breed || "";
            inputs[3].value = animal.age || "";
            inputs[4].value = animal.owner || "";
            inputs[5].value = animal.contact || "";

            editingIndex = index;
            submitButton.textContent = "Update Animal";
            cancelButton.style.display = "inline-block";

            animalForm.scrollIntoView({ behavior: "smooth" });
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {
            if (!confirm("Are you sure you want to delete this animal?")) {
                return;
            }

            const allAnimals =
                JSON.parse(localStorage.getItem("animals")) || [];

            allAnimals.splice(index, 1);

            localStorage.setItem("animals", JSON.stringify(allAnimals));

            resetAnimalForm();
            displayAnimals();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        animalList.appendChild(item);
    });
}

function resetAnimalForm() {
    animalForm.reset();
    editingIndex = -1;
    submitButton.textContent = "Register Animal";
    cancelButton.style.display = "none";
}

animalForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputs = animalForm.querySelectorAll("input");

    const animal = {
        name: inputs[0].value.trim(),
        type: inputs[1].value.trim(),
        breed: inputs[2].value.trim(),
        age: inputs[3].value,
        owner: inputs[4].value.trim(),
        contact: inputs[5].value.trim()
    };

    const animals =
        JSON.parse(localStorage.getItem("animals")) || [];

    if (editingIndex === -1) {
        animals.push(animal);
        alert("Animal registered successfully!");
    } else {
        animals[editingIndex] = animal;
        alert("Animal details updated successfully!");
    }

    localStorage.setItem("animals", JSON.stringify(animals));

    resetAnimalForm();
    displayAnimals();
});

cancelButton.addEventListener("click", resetAnimalForm);

animalSearch.addEventListener("input", displayAnimals);

displayAnimals();