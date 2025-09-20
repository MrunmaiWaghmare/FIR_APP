const BASE_URL = 'http://localhost:8080/api';

export interface UserDTO {
  firstName: string;
  middleName?: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  photoPath?: string;
}
export async function registerUser(user: UserDTO, photo: File): Promise<string> {
  const fd = new FormData();
  fd.append("firstName", user.firstName);
  fd.append("lastName", user.lastName);
  fd.append("mobileNumber", user.mobileNumber);
  fd.append("email", user.email);
  fd.append("password", user.password);
  fd.append("confirmPassword", user.confirmPassword);
  fd.append("photo", photo);

  // Do NOT set Content-Type header, browser will set it automatically

  const response = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    body: fd
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Failed to register user");
  }
  return response.text();
}
