import { User } from "./User.type";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
}

export interface registerPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
}
