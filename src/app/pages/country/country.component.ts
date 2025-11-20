import { Component, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import Chart from "chart.js/auto";
import { LeftDownTopDownResponsiveComponent } from "src/app/components/layouts/leftright-topdown-responsive/leftright-topdown-responsive.component";
import { PageHeaderComponent } from "src/app/components/macro/page-header/page-header.component";
import { TextAndNumberComponent } from "src/app/components/micro/text-and-number/text-and-number.component";
import { TextWithBgComponent } from "src/app/components/micro/text-with-bg/text-with-bg.component";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-country",
    templateUrl: "./country.component.html",
    styleUrls: ["./country.component.scss"],
    standalone: true,
    imports: [
        PageHeaderComponent,
        TextAndNumberComponent,
        TextWithBgComponent,
        LeftDownTopDownResponsiveComponent,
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

    ngOnInit() {
        let countryName: string | null = null;

        this.route.paramMap.subscribe((param) => {
            countryName = param.get("countryName");
        });

        this.countryService.getCountryByName(countryName || "").subscribe(
            (selectedCountry) => {
                if (!selectedCountry) {
                    return;
                }

                this.titlePage = selectedCountry.country;
                const participations = selectedCountry?.participations.map(
                    (i) => i
                );
                this.totalEntries = participations?.length ?? 0;
                const years =
                    selectedCountry?.participations.map((i) => i.year) ?? [];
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
                this.buildChart(years, medals);
            },
            (error) => {
                this.error = error.message;
            }
        );
    }

    buildChart(years: number[], medals: string[]) {
        const lineChart = new Chart("countryChart", {
            type: "line",
            data: {
                labels: years,
                datasets: [
                    {
                        label: "medals",
                        data: medals,
                        backgroundColor: "#0b868f",
                    },
                ],
            },
            options: {
                aspectRatio: 2.5,
            },
        });
        this.lineChart = lineChart;
    }
}
