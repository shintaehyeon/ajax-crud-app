const API_URL = "https://69182cef21a96359486efe99.mockapi.io/students/students";

  let modal;
  let isEditMode;

  document.addEventListener("DOMContentLoaded", () => {
    const modalElement = document.getElementById("editModal");
    modal = new bootstrap.Modal(modalElement);

    loadData();

    document.getElementById("btnAdd").addEventListener("click", () => {
      openAddModal();
    });

    document.getElementById("modalForm").addEventListener("submit", handleSubmit);
  });

  // LOAD DATA (GET)
  async function loadData() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      renderTable(data);
    } catch (err) {
      console.error(err);
      alert("데이터 로드 실패");
    }
  }

  function renderTable(data) {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    data.forEach((item) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.major}</td>
        <td>${item.email}</td>
        <td>${item.grade}</td>
        <td>
          <button class="btn btn-sm btn-warning me-1" onclick="openEditModal('${item.id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteItem('${item.id}')">Delete</button>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  // ADD MODE
  function openAddModal() {
    isEditMode = false;
    document.getElementById("modalTitle").textContent = "Add Student";
    document.getElementById("studentId").value = "";
    document.getElementById("nameInput").value = "";
    document.getElementById("majorInput").value = "";
    document.getElementById("emailInput").value = "";
    document.getElementById("gradeInput").value = "";
    modal.show();
  }

  // EDIT MODE
  async function openEditModal(id) {
    isEditMode = true;
    document.getElementById("modalTitle").textContent = "Edit Student";

    try {
      const res = await fetch(`${API_URL}/${id}`);
      const item = await res.json();

      document.getElementById("studentId").value = item.id;
      document.getElementById("nameInput").value = item.name;
      document.getElementById("majorInput").value = item.major;
      document.getElementById("emailInput").value = item.email;
      document.getElementById("gradeInput").value = item.grade;

      modal.show();
    } catch (err) {
      console.error(err);
      alert("항목 로드 실패");
    }
  }

  // SUBMIT  
  async function handleSubmit(e) {
    e.preventDefault();

    const id = document.getElementById("studentId").value;
    const newItem = {
      name: document.getElementById("nameInput").value,
      major: document.getElementById("majorInput").value,
      email: document.getElementById("emailInput").value,
      grade: Number(document.getElementById("gradeInput").value),
    };

    try {
      if (isEditMode) {
        await fetch(`${API_URL}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newItem),
        });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newItem),
        });
      }

      modal.hide();
      loadData();
    } catch (err) {
      console.error(err);
      alert("저장 실패");
    }
  }

  // DELETE
  async function deleteItem(id) {
    if (!confirm("정말 삭제할까요?")) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      loadData();
    } catch (err) {
      console.error(err);
      alert("삭제 실패");
    }
  }
