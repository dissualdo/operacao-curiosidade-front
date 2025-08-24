// src/app/features/users/list/users-list.component.ts
import { Component, inject, signal, computed, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button'; 
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { UserDto } from '../../../core/models/user.dto';
import { UserFilterDto } from '../../../core/models/user-filter.dto';
import { UsersApiService } from '../../../core/services/users-api.service';

@Component({
  standalone: true,
  selector: 'app-users-list',
  imports: [
    CommonModule,
    MatIconModule,
    MatTableModule,
    MatInputModule, 
    MatSelectModule,
    MatButtonModule,   
    MatToolbarModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './users-report.component.html',
  styleUrls: ['./users-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent implements OnInit {
  private api = inject(UsersApiService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  cols = ['name', 'email', 'isActive'];
  users = signal<UserDto[]>([]);
  isLoading = signal(false);

  // filtros: nome, email, status (all | active | inactive)
  form = this.fb.group({
    userName: [''],
    email: [''],
    status: ['all' as 'all' | 'active' | 'inactive']
  });

  ngOnInit(): void {
    this.fetch(); // carga inicial
  }

  // aplica filtro de status no client (name/email vão ao server)
  filtered = computed(() => {
    const list = this.users();
    const status = this.form.value.status ?? 'all';

    if (status === 'all') return list;
    const flag = status === 'active';
    return list.filter(u => !!u.isActive === flag);
  });

  fetch(): void {
    this.isLoading.set(true);

    const filter: UserFilterDto = { 
      itensQuantity: 50,
      currentPage: 1
    };

    if(this.form.value.userName)
        filter.userName = this.form.value.userName;

    if(this.form.value.email)
        filter.email = this.form.value.email;

    if(this.form.value.status != "all")
        filter.isActive = this.form.value.status =="active";

    this.api.getList(filter).subscribe({
      next: (users) => this.users.set(users),
      complete: () => this.isLoading.set(false),
      error: () => this.isLoading.set(false)
    });
  }

  clear(): void {
    this.form.reset({ userName: '', email: '', status: 'all' });
    this.fetch();
  }

  print(){
    debugger;
    window.print();  
  }
    
}
