import { Component, inject, OnInit } from "@angular/core";
import { LeftDownTopDownResponsiveComponent } from "src/app/components/layouts/leftright-topdown-responsive/leftright-topdown-responsive.component";
import { ChartRoundComponent } from "src/app/components/macro/chart-round/chart-round.component";
import { PageHeaderComponent } from "src/app/components/macro/page-header/page-header.component";
import { TextAndNumberComponent } from "src/app/components/micro/text-and-number/text-and-number.component";
import { TextWithBgComponent } from "src/app/components/micro/text-with-bg/text-with-bg.component";
import { Country } from "src/app/models/country.model";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-home",
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.scss"],
    standalone: true,
    imports: [
        TextWithBgComponent,
        TextAndNumberComponent,
        PageHeaderComponent,
        LeftDownTopDownResponsiveComponent,
        ChartRoundComponent,
    ],
})
export class HomeComponent implements OnInit {
    private countryService = inject(CountryService);

    public titlePage = "Medals per Country";
    public totalCountries = 0;
    public totalJOs = 0;
    public countries: Country[] = [];
    public error!: string;

    ngOnInit() {
        this.countryService.getCountries().subscribe({
            next: (data) => {
                if (!data || data.length === 0) {
                    return;
                }
                this.countries = data;
                this.totalJOs = Array.from(
                    new Set(
                        data
                            .map((i) => i.participations.map((f) => f.year))
                            .flat()
                    )
                ).length;
                const countries: string[] = data.map((i) => i.country);
                this.totalCountries = countries.length;
            },
            error: (error) => {
                this.error = error.message;
            },
        });
    }
}
