
// 1. Obtener los elementos del HTML
const requestForm = document.getElementById("requestForm");
const requestsContainer = document.getElementById("requestsContainer");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

const totalRequests = document.getElementById("totalRequests");
const pendingRequests = document.getElementById("pendingRequests");
const inProgressRequests = document.getElementById("inProgressRequests");
const completedRequests = document.getElementById("completedRequests");

// 2. Recuperar las solicitudes guardadas
let requests = JSON.parse(localStorage.getItem("requests")) || [];

// 3. Guardar solicitudes en localStorage
function saveRequests() {
    localStorage.setItem("requests", JSON.stringify(requests));
}

// 4. Actualizar las estadísticas
function updateStatistics() {
    totalRequests.textContent = requests.length;

    pendingRequests.textContent = requests.filter(function(request) {
        return request.status === "Pendiente";
    }).length;

    inProgressRequests.textContent = requests.filter(function(request) {
        return request.status === "En proceso";
    }).length;

    completedRequests.textContent = requests.filter(function(request) {
        return request.status === "Finalizada";
    }).length;
}

// 5. Mostrar las solicitudes en pantalla
function renderRequests() {
    requestsContainer.innerHTML = "";

    // Actualizar las estadísticas
    updateStatistics();

    // Obtener los valores de búsqueda y filtro
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;

    // Filtrar las solicitudes
    const filteredRequests = requests.filter(function(request) {
        const matchesName = request.requester
            .toLowerCase()
            .includes(searchTerm);

        const matchesStatus =
            selectedStatus === "" || request.status === selectedStatus;

        return matchesName && matchesStatus;
    });

    // Mostrar un mensaje si no hay resultados
    if (filteredRequests.length === 0) {
        requestsContainer.textContent = requests.length === 0
            ? "No hay solicitudes registradas."
            : "No se encontraron solicitudes con esos filtros.";
        return;
    }

    // Crear una tarjeta para cada solicitud
    filteredRequests.forEach(function(request) {
        const card = document.createElement("div");
        card.classList.add("request-card");

        const title = document.createElement("h3");
        title.textContent = request.requester;

        const description = document.createElement("p");
        description.textContent = request.description;

        const category = document.createElement("p");
        category.textContent = "Categoría: " + request.category;

        const date = document.createElement("p");
        date.textContent = "Fecha: " + request.date;

        const status = document.createElement("p");
        status.textContent = "Estado: " + request.status;

        // Botón para editar
        const editButton = document.createElement("button");
        editButton.textContent = "Editar";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editRequest(request.id);
        });

        // Botón para eliminar
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Eliminar";
        deleteButton.type = "button";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {
            deleteRequest(request.id);
        });

        // Agregar los elementos a la tarjeta
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(category);
        card.appendChild(date);
        card.appendChild(status);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        requestsContainer.appendChild(card);
    });
}

// 6. Registrar una nueva solicitud
requestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const requester = document.getElementById("requester").value.trim();
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    // Validar que todos los campos estén completos
    if (!requester || !description || !category || !date || !status) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    // Crear el objeto de la solicitud
    const newRequest = {
        id: Date.now(),
        requester: requester,
        description: description,
        category: category,
        date: date,
        status: status
    };

    requests.push(newRequest);

    saveRequests();
    renderRequests();

    requestForm.reset();

    alert("Solicitud registrada correctamente.");
});

// 7. Editar una solicitud
function editRequest(id) {
    const request = requests.find(function(item) {
        return item.id === id;
    });

    if (!request) {
        return;
    }

    const newRequester = prompt(
        "Nombre del solicitante:",
        request.requester
    );

    if (newRequester === null) return;

    const newDescription = prompt(
        "Descripción:",
        request.description
    );

    if (newDescription === null) return;

    const newCategory = prompt(
        "Categoría:",
        request.category
    );

    if (newCategory === null) return;

    const newStatus = prompt(
        "Estado: Pendiente, En proceso o Finalizada",
        request.status
    );

    if (newStatus === null) return;

    // Validar los campos
    if (
        !newRequester.trim() ||
        !newDescription.trim() ||
        !newCategory.trim()
    ) {
        alert("Los campos no pueden estar vacíos.");
        return;
    }

    // Validar los estados permitidos
    const validStatuses = [
        "Pendiente",
        "En proceso",
        "Finalizada"
    ];

    if (!validStatuses.includes(newStatus.trim())) {
        alert("El estado seleccionado no es válido.");
        return;
    }

    // Actualizar los datos
    request.requester = newRequester.trim();
    request.description = newDescription.trim();
    request.category = newCategory.trim();
    request.status = newStatus.trim();

    saveRequests();
    renderRequests();

    alert("Solicitud actualizada correctamente.");
}

// 8. Eliminar una solicitud
function deleteRequest(id) {
    const confirmation = confirm(
        "¿Estás seguro de que deseas eliminar esta solicitud?"
    );

    if (!confirmation) {
        return;
    }

    requests = requests.filter(function(request) {
        return request.id !== id;
    });

    saveRequests();
    renderRequests();

    alert("Solicitud eliminada correctamente.");
}

// 9. Activar la búsqueda y los filtros
searchInput.addEventListener("input", renderRequests);
statusFilter.addEventListener("change", renderRequests);

// 10. Mostrar las solicitudes al abrir la aplicación
renderRequests();
