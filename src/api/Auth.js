import api from "../services/api";

const buildLoginParams = (email, password) => {
  const params = new URLSearchParams();
  params.append("email", email);
  params.append("password", password);
  return params;
};

const tryRequest = async (requests) => {
  let lastError;

  for (const request of requests) {
    try {
      return await request();
    } catch (error) {
      lastError = error;
      if (error?.response?.status !== 404) {
        throw error;
      }
    }
  }

  throw lastError;
};

const buildRegisterParams = (userData) => {
  const params = new URLSearchParams();
  Object.entries(userData || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });
  return params;
};

export const Auth = {
  login: async (credentials) => {
    const { email, password } = credentials;
    const query = buildLoginParams(email, password).toString();

    return tryRequest([
      () => api.post(`/auth/login?${query}`),
      () => api.post("/auth/login", { email, password }),
    ]);
  },

  register: async (userData) => {
    const params = buildRegisterParams(userData);
    const formBody = new URLSearchParams(params);

    const endpointVariants = {
      "/auth/auth/register": [
        () => api.post("/auth/auth/register", userData),
        () => api.post(`/auth/auth/register?${params.toString()}`),
        () =>
          api.post("/auth/auth/register", formBody, {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }),
      ],
      "/auth/register": [
        () => api.post("/auth/register", userData),
        () => api.post(`/auth/register?${params.toString()}`),
        () =>
          api.post("/auth/register", formBody, {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }),
      ],
    };

    const endpointOrder = ["/auth/auth/register", "/auth/register"];
    let lastError;

    for (const endpoint of endpointOrder) {
      let endpointMissing = false;
      let endpointLastValidationError;

      for (const attempt of endpointVariants[endpoint]) {
        try {
          return await attempt();
        } catch (error) {
          lastError = error;
          const status = error?.response?.status;

          if (status === 404) {
            endpointMissing = true;
            continue;
          }

          // Endpoint existe: on tente les autres formats de payload avant d'échouer.
          if (status === 400 || status === 422 || status === 415) {
            endpointLastValidationError = error;
            continue;
          }

          throw error;
        }
      }

      if (endpointLastValidationError) {
        throw endpointLastValidationError;
      }

      // Si l'endpoint n'existe pas, on tente le suivant.
      if (!endpointMissing) {
        break;
      }
    }

    throw lastError;
  },

  refresh: () =>
    api.post("/auth/refresh"),
  
  getProfile: () =>
    tryRequest([
      () => api.get("/auth/me"),
      () => api.get("/users/profile"),
    ]),

  updateProfile: (userData) =>
    tryRequest([
      () => api.put("/auth/me", userData),
      () => api.put("/users/profile", userData),
    ]),

  logout: () =>
    api.post("/auth/logout"),

  forgotPassword: (email) =>
    api.post(`/auth/forgot-password?email=${encodeURIComponent(email)}`),

  resetPassword: (token, newPassword) =>
    api.post(`/auth/reset-password/${token}`, { newPassword }),
};