import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../auth.service";

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ReactiveFormsModule
    ],
    providers: [],
    selector: 'app-auth',
    templateUrl: './auth.component.html',
    styleUrls: ['./auth.component.scss']
})
export class AuthComponent {
    protected readonly formGroup = new FormGroup({
        login: new FormControl(),
        password: new FormControl()
    });
    private readonly router = inject(Router);
    private readonly authService = inject(AuthService);

    protected onAuth(): void {
        const { login, password } = this.formGroup.value;
        
        if (login === 'male' && password === 'male') {
            this.authService.setUser('male');
        } else if (login === 'female' && password === 'female') {
            this.authService.setUser('female');
        } else {
            alert('Пользователь не найден');

            return;
        }

        this.router.navigate(['dashboard']);
    }
}