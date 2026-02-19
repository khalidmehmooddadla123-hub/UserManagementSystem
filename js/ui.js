

const usersContainer = document.getElementById("users");
const userCountEl = document.getElementById("user-count");
const modal = document.getElementById("modal");

export const renderUsers = users => {
  usersContainer.innerHTML = "";
  if (!users.length) {
    usersContainer.innerHTML = `<p class="text-center text-gray-400">No users found</p>`;
    userCountEl.textContent = `0 users`;
    return;
  }
  userCountEl.textContent = `${users.length} users`;

users.forEach(user => {
  const userEl = document.createElement("div");
  userEl.className =
    "w-full max-w-2xl mx-auto border mt-4 px-4 border-gray-700 py-4 flex justify-between items-center hover:bg-[#1f2937] transition";

  userEl.innerHTML = `
    <div class="flex items-center gap-4">
      <img src="${user.avatar}" class="w-12 h-12 rounded-full object-cover" />
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2 text-[#F1F5F9] font-semibold">
         ${user.name}
        </div>
        <div class="flex items-center gap-2 text-sm text-[#90A1B9]">
          <i class="fas fa-envelope"></i> ${user.email}
        </div>
        <div class="flex items-center gap-3 text-xs text-[#90A1B9] mt-1">
          <span class="flex items-center gap-1">
            <i class="fas fa-user-tag"></i> ${user.role}
          </span>
          <span class="flex items-center gap-1">
            <i class="fas fa-building"></i> ${user.department}
          </span>
          <span class="flex items-center gap-1 text-[#90A1B9]">
            <i class="fas fa-calendar-alt"></i> Joined ${new Date(user.joined).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-3 cursor-pointer">
      <span class="flex items-center gap-1 ${user.status === 'Active' ? 'bg-[#008236]' : 'bg-[#45556C]'} text-xs px-3 py-1 ">
          ${user.status}
      </span>
      <button class="text-gray-400 hover:text-white">
        <i class="fas fa-ellipsis-v"></i>
      </button>
    </div>
  `;

  userEl.addEventListener("click", () => openModal(user));
  usersContainer.appendChild(userEl);
});

};

export const openModal = user => {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.getElementById("modal-avatar").src = user.avatar;
  document.getElementById("modal-name").textContent = user.name;
  document.getElementById("modal-email").textContent = user.email;
  document.getElementById("modal-role").textContent = user.role;
  document.getElementById("modal-department").textContent = user.department;
  document.getElementById("modal-joined").textContent = new Date(user.joined).toLocaleDateString();
  document.getElementById("modal-status").textContent = user.status;
  document.getElementById("projects-completed").textContent = user.projectsCompleted;
  document.getElementById("tasks-completed").textContent = user.tasksCompleted;
  document.getElementById("hours-logged").textContent = user.hoursLogged;
};

export const closeModal = () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

document.getElementById("modal-close").addEventListener("click", closeModal);
