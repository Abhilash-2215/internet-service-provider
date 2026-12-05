const API = "http://localhost:8080/api/internet-plans";

const form = document.getElementById("planForm");
const searchInput = document.getElementById("searchId");
const statusEl = document.getElementById("statusMessage");
let statusTimer = null;

function clearStatus() {
    if (statusTimer) {
        clearTimeout(statusTimer);
        statusTimer = null;
    }
    statusEl.className = "status-message";
    statusEl.textContent = "";
}

function showStatus(message, type = "info") {
    statusEl.textContent = message;
    statusEl.className = `status-message visible ${type}`;
    if (statusTimer) {
        clearTimeout(statusTimer);
    }
    statusTimer = setTimeout(clearStatus, 5000);
}

async function extractErrorMessage(response, fallback) {
    try {
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
            const data = await response.json();
            if (data && data.errors && typeof data.errors === "object") {
                const details = Object.values(data.errors).join("; ");
                if (details) return details;
            }
            if (data && data.message) return data.message;
        } else {
            const text = await response.text();
            if (text) return text;
        }
    } catch (_) {
        // Ignore parse errors and fall back to default message
    }
    return fallback;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("planId").value;
    const planName = document.getElementById("planName").value.trim();

    if (!planName) {
        showStatus("Plan name is required", "error");
        return;
    }

    const plan = {
        planName,
        speedMbps: Number(document.getElementById("speedMbps").value),
        monthlyPrice: Number(document.getElementById("monthlyPrice").value),
        dataLimitGB: Number(document.getElementById("dataLimitGB").value),
        validityDays: Number(document.getElementById("validityDays").value),
        connectionType: document.getElementById("connectionType").value,
        isActive: document.getElementById("isActive").value === "true"
    };

    if (id === "") {
        addPlan(plan);
    } else {
        updatePlan(id, plan);
    }
});

searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        searchPlan();
    }
});

async function addPlan(plan) {
    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(plan)
        });

        if (response.ok) {
            showStatus("Internet plan added successfully", "success");
            resetForm();
            await getAllPlans();
        } else {
            const msg = await extractErrorMessage(response, "Failed to add plan");
            showStatus(msg, "error");
        }
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

async function showAllPlans() {
    searchInput.value = "";
    clearStatus();
    await getAllPlans();
}

async function getAllPlans() {
    try {
        const response = await fetch(API);
        if (!response.ok) {
            const msg = await extractErrorMessage(response, "Failed to load internet plans");
            showStatus(msg, "error");
            return;
        }
        const plans = await response.json();
        displayPlans(Array.isArray(plans) ? plans : []);
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

function createCell(text, className = "") {
    const td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
}

function displayPlans(plans) {
    const table = document.getElementById("planTable");
    table.innerHTML = "";

    const validPlans = plans.filter(Boolean);
    if (validPlans.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 9;
        td.className = "empty-state";
        td.textContent = "No internet plans found.";
        tr.appendChild(td);
        table.appendChild(tr);
        return;
    }

    validPlans.forEach(plan => {
        const tr = document.createElement("tr");

        tr.appendChild(createCell(String(plan.planId)));
        tr.appendChild(createCell(plan.planName));
        tr.appendChild(createCell(`${plan.speedMbps} Mbps`));
        tr.appendChild(createCell(`₹${plan.monthlyPrice}`));
        tr.appendChild(createCell(`${plan.dataLimitGB} GB`));
        tr.appendChild(createCell(`${plan.validityDays} Days`));
        tr.appendChild(createCell(plan.connectionType));
        tr.appendChild(
            createCell(
                plan.isActive ? "Active" : "Inactive",
                plan.isActive ? "active" : "inactive"
            )
        );

        const actionsTd = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "edit";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => editPlan(plan.planId));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deletePlan(plan.planId));

        actionsTd.appendChild(editBtn);
        actionsTd.appendChild(deleteBtn);
        tr.appendChild(actionsTd);

        table.appendChild(tr);
    });
}

async function searchPlan() {
    const rawId = searchInput.value.trim();

    if (rawId === "" || Number(rawId) <= 0 || !Number.isInteger(Number(rawId))) {
        showStatus("Please enter a valid positive Plan ID", "error");
        return;
    }

    try {
        const response = await fetch(`${API}/${rawId}`);

        if (!response.ok) {
            showStatus("Internet plan not found", "error");
            displayPlans([]);
            return;
        }

        const plan = await response.json();
        if (!plan) {
            showStatus("Internet plan not found", "error");
            displayPlans([]);
            return;
        }

        displayPlans([plan]);
        showStatus(`Showing plan #${plan.planId}`, "info");
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

async function editPlan(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            showStatus("Plan not found", "error");
            return;
        }

        const plan = await response.json();
        if (!plan) {
            showStatus("Plan not found", "error");
            return;
        }

        document.getElementById("planId").value = plan.planId;
        document.getElementById("planName").value = plan.planName;
        document.getElementById("speedMbps").value = plan.speedMbps;
        document.getElementById("monthlyPrice").value = plan.monthlyPrice;
        document.getElementById("dataLimitGB").value = plan.dataLimitGB;
        document.getElementById("validityDays").value = plan.validityDays;
        document.getElementById("connectionType").value = plan.connectionType;
        document.getElementById("isActive").value = String(Boolean(plan.isActive));

        document.getElementById("formTitle").innerText = "Update Internet Plan";
        document.getElementById("submitBtn").innerText = "Update Plan";

        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

async function updatePlan(id, plan) {
    try {
        const response = await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(plan)
        });

        if (response.ok) {
            showStatus("Internet plan updated successfully", "success");
            resetForm();
            await getAllPlans();
        } else {
            const msg = await extractErrorMessage(response, "Failed to update plan");
            showStatus(msg, "error");
        }
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

async function deletePlan(id) {
    if (!confirm("Are you sure you want to delete this plan?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            if (document.getElementById("planId").value === String(id)) {
                resetForm();
            }
            showStatus("Internet plan deleted successfully", "success");
            await getAllPlans();
        } else {
            const msg = await extractErrorMessage(response, "Failed to delete plan");
            showStatus(msg, "error");
        }
    } catch (error) {
        showStatus("Unable to reach backend server", "error");
    }
}

function resetForm() {
    form.reset();
    document.getElementById("planId").value = "";
    document.getElementById("formTitle").innerText = "Add Internet Plan";
    document.getElementById("submitBtn").innerText = "Add Plan";
}

getAllPlans();
