import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { UserDto } from '../models/user.dto'; 
import { UserFilterDto } from '../models/user-filter.dto';
  
@Injectable({ providedIn: 'root' })
export class UsersApiService {
  private api = inject(ApiService);

  // Users
  getById(id: number): Observable<UserDto> {
    return this.api.get<UserDto>(`user/${id}`);
  }

  getList(filter?: UserFilterDto): Observable<UserDto[]> {
    return this.api.get<UserDto[]>(`user`, filter);
  }

  createUser(body: UserDto): Observable<UserDto> {
    return this.api.post<UserDto>(`user`, body);
  }

  updateUser(id: number, body: Partial<UserDto>): Observable<UserDto> {
    return this.api.post<UserDto>(`user/${id}`, body);
  }
 
}
