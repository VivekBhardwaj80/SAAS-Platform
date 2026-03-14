import api from "../../services/axios";

const GENERATE_QUESTION_BASE_URL = "/interview";

export const generateQuestion = async (question: any) => {
  const data = await api.post(`${GENERATE_QUESTION_BASE_URL}`, question);
  return data
};
