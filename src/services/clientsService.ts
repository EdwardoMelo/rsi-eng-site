import { apiClient } from "./apiClient";

export type Client = {
  id: number;
  name: string;
  image: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ClientPayload = {
  name: string;
  image: string;
  sortOrder?: number;
};

export async function fetchClients(): Promise<Client[]> {
  const { data } = await apiClient.get<Client[]>("/clients");
  return data;
}

export async function fetchClient(id: number): Promise<Client> {
  const { data } = await apiClient.get<Client>(`/clients/${id}`);
  return data;
}

export async function createClient(payload: ClientPayload): Promise<Client> {
  const { data } = await apiClient.post<Client>("/clients", payload);
  return data;
}

export async function updateClient(
  id: number,
  payload: Partial<ClientPayload>,
): Promise<Client> {
  const { data } = await apiClient.patch<Client>(`/clients/${id}`, payload);
  return data;
}

export async function deleteClient(id: number): Promise<void> {
  await apiClient.delete(`/clients/${id}`);
}

export const clientsService = {
  fetchClients,
  fetchClient,
  createClient,
  updateClient,
  deleteClient,
};

export default clientsService;
