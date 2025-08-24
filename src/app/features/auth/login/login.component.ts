import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatInputModule }     from '@angular/material/input';
import { MatButtonModule }    from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule }      from '@angular/material/icon';
import { MatCheckboxModule }  from '@angular/material/checkbox';

import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { UserSessionService } from '../../../core/services/user-session.service';
import { AuthResponseDto } from '../../../core/models/auth.dto';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private session = inject(UserSessionService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMsg  = signal<string | null>(null);
  hidePassword = signal(true);

  form = this.fb.group({
    login: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    remember: [true]
  });

  onKeydownEnter(event: KeyboardEvent) {
    if (event.key === 'Enter') this.submit();
  }

  submit() {
    this.errorMsg.set(null);
    if (this.form.invalid || this.isLoading()) return;

    this.isLoading.set(true);

    // payload compatível com o AuthController (LoginRequest: login, password)
    const payload = {
      login: this.form.value.login as string,
      password: this.form.value.password as string
    };

    this.api.post<AuthResponseDto>('Authentication', payload).subscribe({
      next: async (auth) => {
        
        let token = auth.accessToken; 
        this.auth.token = token;

        // hidrata sessão: decodifica claims e carrega nome do usuário
        await this.session.hydrateAfterLogin();

        // “remember me”: se você quiser implementar expiração custom,
        // pode trocar o storage aqui por sessionStorage quando false.
        // (Por padrão, AuthService já usa localStorage.)
        if (this.form.value.remember === false) {
          // mover token para sessionStorage (opcional)
          localStorage.removeItem('oc.jwt');
          sessionStorage.setItem('oc.jwt', token);
        }

        this.router.navigateByUrl('/users');
      },
      error: (err) => {
        const msg = err?.status === 401
          ? 'Invalid credentials.'
          : 'Login failed. Please try again.';
        this.errorMsg.set(msg);
        this.isLoading.set(false);
      },
      complete: () => this.isLoading.set(false)
    });
  }
}
