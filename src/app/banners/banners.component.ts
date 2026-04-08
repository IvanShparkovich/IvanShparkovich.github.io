import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { AuthService } from "../auth.service";
import { females, males } from "../constants";
import { NgStyle } from "@angular/common";

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        NgStyle,
    ],
    providers: [],
    selector: 'app-banners',
    styleUrls: ['./banners.component.scss'],
    templateUrl: './banners.component.html',
})
export class BannersComponent {
    protected readonly banners: typeof males;

    private readonly authService = inject(AuthService);

    constructor() {
        const user = this.authService.user;

        if (user === 'male') {
            this.banners = males;
        } else {
            this.banners = females;
        }
    }
}