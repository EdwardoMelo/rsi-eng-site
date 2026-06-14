import { apiClient } from "./apiClient";

export type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
  conclusionDate: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectMedia = {
  id: number;
  url: string;
  sortOrder: number;
};

export type ProjectDetail = Project & {
  images: ProjectMedia[];
  videos: ProjectMedia[];
};

export type ProjectPayload = {
  name: string;
  description: string;
  image: string;
  conclusionDate: string;
};

export async function fetchProjects(): Promise<Project[]> {
  const { data } = await apiClient.get<Project[]>("/projects");
  return data;
}

export async function fetchProject(id: number): Promise<ProjectDetail> {
  const { data } = await apiClient.get<ProjectDetail>(`/projects/${id}`);
  return data;
}

export async function createProject(payload: ProjectPayload): Promise<Project> {
  const { data } = await apiClient.post<Project>("/projects", payload);
  return data;
}

export async function updateProject(
  id: number,
  payload: Partial<ProjectPayload>,
): Promise<Project> {
  const { data } = await apiClient.patch<Project>(`/projects/${id}`, payload);
  return data;
}

export type ProjectImagePayload = {
  url: string;
  sortOrder?: number;
};

export async function deleteProject(id: number): Promise<void> {
  await apiClient.delete(`/projects/${id}`);
}

export async function addProjectImage(
  projectId: number,
  payload: ProjectImagePayload,
): Promise<ProjectMedia> {
  const { data } = await apiClient.post<ProjectMedia>(
    `/projects/${projectId}/images`,
    payload,
  );
  return data;
}

export async function updateProjectImage(
  projectId: number,
  imageId: number,
  payload: Partial<ProjectImagePayload>,
): Promise<ProjectMedia> {
  const { data } = await apiClient.patch<ProjectMedia>(
    `/projects/${projectId}/images/${imageId}`,
    payload,
  );
  return data;
}

export async function deleteProjectImage(
  projectId: number,
  imageId: number,
): Promise<void> {
  await apiClient.delete(`/projects/${projectId}/images/${imageId}`);
}

export const projectsService = {
  fetchProjects,
  fetchProject,
  createProject,
  updateProject,
  deleteProject,
  addProjectImage,
  updateProjectImage,
  deleteProjectImage,
};

export default projectsService;
