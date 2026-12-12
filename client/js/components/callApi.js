const pulse = {
  async post(route, data) {
    const res = await fetch(`${ENV.API_URL}/api/${route}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  },
  async get(route) {
    const res = await fetch(`${ENV.API_URL}/api/${route}`);
    return await res.json();
  },
  async put(route, data) {
    const res = await fetch(`${ENV.API_URL}/api/${route}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  },
  async update(route, data) {
    const res = await fetch(`${ENV.API_URL}/api/${route}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json;
  },
  async delete(route, data) {
    const res = await fetch(`${ENV.API_URL}/api/${route}`, {
      method: "DELETE",
    });
    return await res.json();
  },
};

export default pulse;
