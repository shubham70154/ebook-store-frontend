export function getApiErrorMessage(error, fallback, fieldNames = []) {
  const data = error?.response?.data;

  for (const key of ["message", ...fieldNames]) {
    const message = data?.[key];
    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return fallback;
}
