

import { getUsers } from "./api.js";
import { renderUsers, openModal } from "./ui.js";

const searchInput = document.getElementById("search");
const filterRole = document.getElementById("filter-role");
const filterDept = document.getElementById("filter-department");
const filterStatus = document.getElementById("filter-status");
const sortSelect = document.getElementById("sort");

let allUsers = [];
let filteredUsers = [];

const populateFilters = users => {
  const roles = [...new Set(users.map(u => u.role))];
  const departments = [...new Set(users.map(u => u.department))];
  roles.forEach(r => filterRole.insertAdjacentHTML("beforeend", `<option value="${r}">${r}</option>`));
  departments.forEach(d => filterDept.insertAdjacentHTML("beforeend", `<option value="${d}">${d}</option>`));
};

const applyFilters = () => {
  const term = searchInput.value.toLowerCase();
  filteredUsers = allUsers.filter(u =>
    u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
  );
  if (filterRole.value) filteredUsers = filteredUsers.filter(u => u.role === filterRole.value);
  if (filterDept.value) filteredUsers = filteredUsers.filter(u => u.department === filterDept.value);
  if (filterStatus.value) filteredUsers = filteredUsers.filter(u => u.status === filterStatus.value);
  if (sortSelect.value === "asc") filteredUsers.sort((a,b) => new Date(a.joined) - new Date(b.joined));
  if (sortSelect.value === "desc") filteredUsers.sort((a,b) => new Date(b.joined) - new Date(a.joined));
  renderUsers(filteredUsers);
};

const init = async () => {
  allUsers = await getUsers();
  filteredUsers = [...allUsers];
  populateFilters(allUsers);

  const lastSearch = sessionStorage.getItem("lastSearch");
  if (lastSearch) searchInput.value = lastSearch;

  applyFilters();
};

searchInput.addEventListener("input", e => {
  sessionStorage.setItem("lastSearch", e.target.value);
  applyFilters();
});
filterRole.addEventListener("change", applyFilters);
filterDept.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

init();
