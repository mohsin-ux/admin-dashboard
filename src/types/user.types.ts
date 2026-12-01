export interface StoreUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: { name: string } | null; // The nested role object from your backend
  createdAt: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password?: string; // Backend might require this
  roleName: string;
  phone?: string;
}
