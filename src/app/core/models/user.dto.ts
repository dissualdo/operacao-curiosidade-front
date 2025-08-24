export interface UserDto {
  id?: number;
  name: string;
  age?: number | null;
  email: string;
  address?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string | null;
  idAuthentication?: number | null;
  otherInfo?: string | null;
  interests?: string | null;
  feelings?: string | null;
}
