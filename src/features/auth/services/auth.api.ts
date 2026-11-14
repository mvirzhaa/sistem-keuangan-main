import {
  apiService,
  mockResponse,
  USE_MOCK_DATA,
} from "../../../common/services/apiService";
import type { ApiResponse } from "../../../common/types/apiTypes";
import { MOCK_USERS, resolveMockLogin } from "../constants/mockAuth";
import type {
  LoginRequest,
  LoginResponse,
  User,
} from "../types/auth.types";

export const authApi = {
  /**
   * Request login pengguna
   * @param credentials Email dan Password
   */
  login: (credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(resolveMockLogin(credentials), "Login berhasil");
    }
    return apiService.post<LoginResponse>("/auth/login", credentials);
  },

  /**
   * Request logout dari server
   */
  logout: (): Promise<ApiResponse<void>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(undefined as void, "Logout berhasil");
    }
    return apiService.post<void>("/auth/logout");
  },

  /**
   * Refresh auth token
   * @param refreshToken Refresh token string
   */
  refreshToken: (
    refreshToken: string,
  ): Promise<ApiResponse<{ access_token: string; refresh_token: string }>> => {
    if (USE_MOCK_DATA) {
      return mockResponse({
        access_token: "mock-jwt-refreshed-token",
        refresh_token: refreshToken,
      });
    }
    return apiService.post("/auth/refresh", { refresh_token: refreshToken });
  },

  /**
   * Mengambil data profil user yang sedang login
   */
  getProfile: (): Promise<ApiResponse<User>> => {
    if (USE_MOCK_DATA) {
      return mockResponse(MOCK_USERS[0]);
    }
    return apiService.get<User>("/auth/profile");
  },
};

export default authApi;
