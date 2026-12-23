export function validateUsername(username) {
  return username.trim() ? "" : "Enter a username.";
}

export function validatePassword(password) {
  return password ? "" : "Enter a password.";
}
