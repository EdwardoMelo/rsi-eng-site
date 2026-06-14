import { apiClient } from "./apiClient";

export type Feedback = {
  id: number;
  name: string;
  company: string;
  description: string;
  image: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type FeedbackPayload = {
  name: string;
  company?: string;
  description: string;
  image: string;
  sortOrder?: number;
};

export async function fetchFeedbacks(): Promise<Feedback[]> {
  const { data } = await apiClient.get<Feedback[]>("/feedbacks");
  return data;
}

export async function fetchFeedback(id: number): Promise<Feedback> {
  const { data } = await apiClient.get<Feedback>(`/feedbacks/${id}`);
  return data;
}

export async function createFeedback(payload: FeedbackPayload): Promise<Feedback> {
  const { data } = await apiClient.post<Feedback>("/feedbacks", payload);
  return data;
}

export async function updateFeedback(
  id: number,
  payload: Partial<FeedbackPayload>,
): Promise<Feedback> {
  const { data } = await apiClient.patch<Feedback>(`/feedbacks/${id}`, payload);
  return data;
}

export async function deleteFeedback(id: number): Promise<void> {
  await apiClient.delete(`/feedbacks/${id}`);
}

export const feedbacksService = {
  fetchFeedbacks,
  fetchFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};

export default feedbacksService;
