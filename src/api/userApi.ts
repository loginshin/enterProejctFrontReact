// 도메인별 API
import { apiRequest } from "./request";

// 회원가입
export function signUp(payload: {
  userId: string;
  userName: string;
  userPassword: string;
}) {
  return apiRequest("post", "/users/signup", payload);
}
