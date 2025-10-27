import API from "./api";

export const customerService = {
  getAllCustomers: () => API.get("/customers"),
  getPaginatedCustomers: (page = 0, size = 5) =>
    API.get(`/customers/paginated?page=${page}&size=${size}`),
  getCustomerById: (id) => API.get(`/customers/${id}`),
  addCustomer: (customer) => API.post("/customers", customer),
  updateCustomer: (id, customer) => API.put(`/customers/${id}`, customer),
  deleteCustomer: (id) => API.delete(`/customers/${id}`),
};

export const {
  getAllCustomers,
  getPaginatedCustomers,
  getCustomerById,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} = customerService;
