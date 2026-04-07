import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [],
    selector: 'app-male',
    templateUrl: './male.component.html',
    styleUrls: ['./male.component.scss']
})
export class MaleComponent {
    protected scroll(): void {
        document.getElementById('offers')?.scrollIntoView({
            behavior: 'smooth'
        })
    }
}