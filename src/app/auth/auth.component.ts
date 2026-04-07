import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";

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

    protected onAuth(): void {
        const { login, password } = this.formGroup.value;

        if (login === 'male' && password === 'male') {
            this.router.navigate(['male'])
        } else if (login === 'female' && password === 'female') {
            this.router.navigate(['female'])
        } else {
            alert('Пользователь не найден')
        }
    }
}