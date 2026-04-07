import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [],
    selector: 'app-female',
    templateUrl: './female.component.html',
    styleUrls: ['./female.component.scss']
})
export class FemaleComponent {
    protected scroll(): void {
        document.getElementById('offers')?.scrollIntoView({
            behavior: 'smooth'
        })
    }
}