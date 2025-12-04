import { Component, inject, Input, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import Chart from "chart.js/auto";
import { Country } from "src/app/models/country.model";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-chart-round",
    templateUrl: "./chart-round.component.html",
    styleUrls: ["./chart-round.component.scss"],
    standalone: true,
})
export class ChartRoundComponent implements OnInit {
    private countryService = inject(CountryService);
    private router = inject(Router);

    public pieChart!: Chart<"pie", number[], string>;
    public error!: string;

    ngOnInit() {
        // Mode Input
        this.countryService.getCountries().subscribe({
            next: (countries) => {
                if (!countries || countries.length === 0) {
                    return;
                }

                const sumOfAllMedalsYears = countries.map((c) =>
                    c.participations
                        .map((e) => e.medalsCount)
                        .reduce((acc, i) => acc + i, 0)
                );
                this.buildPieChart(countries, sumOfAllMedalsYears);
            },
            error: (error) => {
                this.error = error.message;
            },
        });
    }

    // to component
    buildPieChart(countries: Country[], sumOfAllMedalsYears: number[]) {
        const pieChart = new Chart("DashboardPieChart", {
            type: "pie",
            data: {
                labels: countries.map((e) => e.country),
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
                    if (!e.native) {
                        return;
                    }
                    const points = pieChart.getElementsAtEventForMode(
                        e.native,
                        "point",
                        { intersect: true },
                        true
                    );
                    if (!points.length) {
                        return;
                    }

                    const firstPoint = points[0];
                    const countryName =
                        pieChart.data.labels?.[firstPoint.index] ?? "";
                    const id = countries.find(
                        (e) => e.country === countryName
                    )?.id;

                    this.router.navigate(["country", id]);
                },
            },
        });
        this.pieChart = pieChart;
    }
}
