import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { SpinnerComponent } from '../../shared/spinner/spinner';
import { ToastComponent } from '../../shared/toast/toast';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent, ToastComponent],
  template: `
    <app-spinner [show]="loading"></app-spinner>
    <app-toast [message]="toastMsg" type="error"></app-toast>

    <div class="container">
      <div class="card">
        <h2>Login</h2>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <label>
            Usuário *
            <input type="text" formControlName="username" [class.invalid]="form.controls.username.touched && form.controls.username.invalid">
          </label>

          <label>
            Senha *
            <input type="password" formControlName="password" [class.invalid]="form.controls.password.touched && form.controls.password.invalid">
          </label>

          <button class="btn" type="submit">Entrar</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .container { min-height: 100vh; display: grid; place-items: center; padding: 16px; background: #f7f7f7; }
    .card { width: 100%; max-width: 420px; background: #fff; border: 1px solid #eee; border-radius: 14px; padding: 16px; }
    label { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; font-size: 13px; }
    input { border: 1px solid #ddd; border-radius: 10px; padding: 8px; font-size: 14px; }
    .invalid { border-color: #cc3b3b; }
    .btn { width: 100%; margin-top: 14px; padding: 10px 12px; border-radius: 10px; border: 1px solid #ddd; background: #111; color: #fff; cursor: pointer; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;
  toastMsg: string | null = null;

  form = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.toastMsg = null;
    this.loading = true;

    // const payload = this.form.value;
    // this.auth.login(payload).subscribe({
    //   next: () => {
        this.loading = false;
        this.router.navigateByUrl('/kanban');
    //   },
    //   error: () => {
    //     this.loading = false;
    //     this.toastMsg = 'Falha ao autenticar.';
    //   }
    // });
  }
}
