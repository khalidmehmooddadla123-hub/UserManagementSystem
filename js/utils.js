export const filterUsers = (users = [], filters = {}) => {
  const { search = "", role = "", status = "" } = filters;

  return users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) &&
    (role ? user.role === role : true) &&
    (status ? user.status === status : true)
  );
};

export const sortUsers = (users = [], sortBy = "") => {
  return [...users].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "joined") return new Date(b.joined) - new Date(a.joined);
    return 0;
  });
};
