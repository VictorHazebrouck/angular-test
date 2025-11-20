import { HttpErrorResponse } from "@angular/common/http";
import { Component, inject, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import Chart from "chart.js/auto";
import { LeftDownTopDownResponsiveComponent } from "src/app/components/layouts/leftright-topdown-responsive/leftright-topdown-responsive.component";
import { PageHeaderComponent } from "src/app/components/macro/page-header/page-header.component";
import { TextAndNumberComponent } from "src/app/components/micro/text-and-number/text-and-number.component";
import { TextWithBgComponent } from "src/app/components/micro/text-with-bg/text-with-bg.component";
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
    ],
})
export class HomeComponent implements OnInit {
    private countryService = inject(CountryService);
    private router = inject(Router);

    public pieChart!: Chart<"pie", number[], string>;
    public totalCountries = 0;
    public totalJOs = 0;
    public error!: string;
    titlePage = "Medals per Country";

    ngOnInit() {
        this.countryService.getCountries().subscribe(
            (data) => {
                console.log(`Liste des données : ${JSON.stringify(data)}`);
                if (data && data.length > 0) {
                    this.totalJOs = Array.from(
                        new Set(
                            data
                                .map((i) => i.participations.map((f) => f.year))
                                .flat()
                        )
                    ).length;
                    const countries: string[] = data.map((i) => i.country);
                    this.totalCountries = countries.length;
                    const medals = data.map((i) =>
                        i.participations.map((i) => i.medalsCount)
                    );
                    const sumOfAllMedalsYears = medals.map((i) =>
                        i.reduce((acc, i) => acc + i, 0)
                    );
                    this.buildPieChart(countries, sumOfAllMedalsYears);
                }
            },
            (error: HttpErrorResponse) => {
                console.log(`erreur : ${error}`);
                this.error = error.message;
            }
        );
    }

    buildPieChart(countries: string[], sumOfAllMedalsYears: number[]) {
        const pieChart = new Chart("DashboardPieChart", {
            type: "pie",
            data: {
                labels: countries,
                datasets: [
                    {
                        label: "Medals",
                        data: sumOfAllMedalsYears,
                        backgroundColor: [
                            "#0b868f",
                            "#adc3de",
                            "#7a3c53",
                            "#8f6263",
                            "orange",
                            "#94819d",
                        ],
                        hoverOffset: 4,
                    },
                ],
            },
            options: {
                aspectRatio: 2.5,
                onClick: (e) => {
                    if (e.native) {
                        const points = pieChart.getElementsAtEventForMode(
                            e.native,
                            "point",
                            { intersect: true },
                            true
                        );
                        if (points.length) {
                            const firstPoint = points[0];
                            const countryName = pieChart.data.labels
                                ? pieChart.data.labels[firstPoint.index]
                                : "";
                            this.router.navigate(["country", countryName]);
                        }
                    }
                },
            },
        });
        this.pieChart = pieChart;
    }
}
