import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    public user?: string;

    public setUser(user: string): void {
        this.user = user;
    }
}
