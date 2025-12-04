import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map, Observable } from "rxjs";
import { Country } from "../models/country.model";

@Injectable({
    providedIn: "root",
})
export class CountryService {
    private http = inject(HttpClient);
    private apiUrl = "/assets/mock/olympic.json";

    getCountries(): Observable<Country[]> {
        return this.http.get<Country[]>(this.apiUrl);
    }

    // passer en mode id
    getCountryByName(name: string): Observable<Country | undefined> {
        return this.http
            .get<Country[]>(this.apiUrl)
            .pipe(
                map((countries) => countries.find((c) => c.country === name))
            );
    }

    getCountryById(id: string): Observable<Country | undefined> {
        return this.http
            .get<Country[]>(this.apiUrl)
            .pipe(
                map((countries) => countries.find((c) => c.id === Number(id)))
            );
    }
}
