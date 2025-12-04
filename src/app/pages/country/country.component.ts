import { Component, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import Chart from "chart.js/auto";
import { LeftDownTopDownResponsiveComponent } from "src/app/components/layouts/leftright-topdown-responsive/leftright-topdown-responsive.component";
import { ChartLinesComponent } from "src/app/components/macro/chart-lines/chart-lines.component";
import { PageHeaderComponent } from "src/app/components/macro/page-header/page-header.component";
import { TextAndNumberComponent } from "src/app/components/micro/text-and-number/text-and-number.component";
import { TextWithBgComponent } from "src/app/components/micro/text-with-bg/text-with-bg.component";
import { Country } from "src/app/models/country.model";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-country",
    templateUrl: "./country.component.html",
    styleUrls: ["./country.component.scss"],
    standalone: true,
    imports: [
        RouterModule,
        PageHeaderComponent,
        TextAndNumberComponent,
        TextWithBgComponent,
        LeftDownTopDownResponsiveComponent,
        ChartLinesComponent,
    ],
})
export class CountryComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private countryService = inject(CountryService);

    public lineChart!: Chart<"line", string[], number>;
    public titlePage = "";
    public totalEntries = 0;
    public totalMedals = 0;
    public totalAthletes = 0;
    public error!: string;
    public countryId = "";
    public selectedCountry?: Country;

    ngOnInit() {
        this.route.paramMap.subscribe((param) => {
            this.countryId = param.get("countryName") || "";
        });

        this.countryService.getCountryById(this.countryId || "").subscribe({
            next: (selectedCountry) => {
                if (!selectedCountry) {
                    return;
                }

                this.selectedCountry = selectedCountry;
                this.titlePage = selectedCountry.country;
                const participations = selectedCountry?.participations.map(
                    (i) => i
                );
                this.totalEntries = participations?.length ?? 0;

                const medals =
                    selectedCountry?.participations.map((i) =>
                        i.medalsCount.toString()
                    ) ?? [];
                this.totalMedals = medals.reduce(
                    (accumulator, item) => accumulator + parseInt(item),
                    0
                );
                const nbAthletes =
                    selectedCountry?.participations.map((i) =>
                        i.athleteCount.toString()
                    ) ?? [];
                this.totalAthletes = nbAthletes.reduce(
                    (accumulator, item) => accumulator + parseInt(item),
                    0
                );
            },
            error: (error) => {
                this.error = error.message;
            },
        });
    }
}
