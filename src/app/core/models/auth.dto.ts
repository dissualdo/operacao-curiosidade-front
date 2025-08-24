export interface AuthResponseDto {
  idUser: number;
  email: string;
  expiration: string;        
  accessToken: string;
  authenticated: boolean;
  profileType: number;        
  created: string;          
  profileId: number; 
}
