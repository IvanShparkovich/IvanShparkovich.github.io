import { ChangeDetectionStrategy, Component } from "@angular/core";
import { BannersComponent } from "../banners/banners.component";

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        BannersComponent,
    ],
    providers: [],
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    protected navigate(): void {
        document.querySelector('#banners')?.scrollIntoView({
            behavior: 'smooth',
        });
    }
}
