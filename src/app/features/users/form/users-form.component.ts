// src/app/features/users/form/users-form.component.ts
import { Component, OnInit, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

import { UsersApiService } from '../../../core/services/users-api.service';
import { UserDto } from '../../../core/models/user.dto';
import { CuriosityDto } from '../../../core/models/curiosity.dto';

@Component({
  standalone: true,
  selector: 'app-users-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatButtonModule
  ],
  templateUrl: './users-form.component.html',
  styleUrls: ['./users-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(UsersApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // state
  isEdit = signal(false);
  isSaving = signal(false);
  userId = signal<number | null>(null);
  title = computed(() => this.isEdit() ? 'Editar usuário' : 'Novo usuário');

  // step forms
  factsForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    age: [null as number | null],
    address: [''],
    isActive: [true]
  });

  otherInfoForm = this.fb.group({ otherInfo: [''] });
  interestsForm = this.fb.group({ interests: [''] });
  feelingsForm = this.fb.group({ feelings: [''] });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (id) {
      this.isEdit.set(true);
      this.userId.set(id);
      this.loadUser(id);
    }
  }

  private loadUser(id: number) {
    this.api.getById(id).subscribe((u: UserDto) => { 
      this.factsForm.patchValue({
        name: u.name,
        email: u.email,
        age: u.age ?? null,
        address: u.address ?? '',
        isActive: !!u.isActive
      });
      this.otherInfoForm.patchValue({
        otherInfo: u.otherInfo 
      });
      this.interestsForm.patchValue({
        interests: u.interests 
      });
      this.feelingsForm.patchValue({
        feelings: u.feelings 
      });
    });
 
  }

  save() {
    if (this.factsForm.invalid) return;
    this.isSaving.set(true);

    const facts = this.factsForm.value as UserDto;
    
    facts.feelings=this.feelingsForm.value.feelings ?? '';
    facts.otherInfo= this.otherInfoForm.value.otherInfo ?? '';
    facts.interests= this.interestsForm.value.interests ?? '';

    if (!this.isEdit()) {
      const createUserBody: UserDto = {
        name: facts.name,
        email: facts.email,
        age: facts.age ?? null,
        address: facts.address ?? '',
        isActive: !!facts.isActive,
        feelings: facts.feelings ?? null,
        otherInfo: facts.otherInfo ?? null,
        interests: facts.interests ?? null 
      };

      this.api.createUser(createUserBody).subscribe({
        next: (created) => {
          const uid = created.id!; 
          this.isSaving.set(false);
          this.afterSave();
        },
        error: () => this.isSaving.set(false)
      });
    } else {
      const uid = this.userId()!;
      this.api.updateUser(uid, {
        name: facts.name,
        email: facts.email,
        age: facts.age ?? null,
        address: facts.address ?? '',
        isActive: !!facts.isActive,
        feelings: facts.feelings ?? null,
        otherInfo: facts.otherInfo ?? null,
        interests: facts.interests ?? null 
      }).subscribe({
        next: (created) => {
          const uid = created.id!; 
          this.isSaving.set(false);
          this.afterSave();
        },
        error: () => this.isSaving.set(false)
      });
    }
  }

  backUsers(){
    this.afterSave();
  }

  private afterSave() {
    this.isSaving.set(false);
    this.router.navigateByUrl('/users');
  }
}
