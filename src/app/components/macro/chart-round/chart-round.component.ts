import { Component, inject, Input, OnChanges } from "@angular/core";
import { Router } from "@angular/router";
import Chart from "chart.js/auto";
import { Country } from "src/app/models/country.model";

@Component({
    selector: "app-chart-round",
    templateUrl: "./chart-round.component.html",
    styleUrls: ["./chart-round.component.scss"],
    standalone: true,
})
export class ChartRoundComponent implements OnChanges {
    private router = inject(Router);

    @Input() countries: Country[] = [];

    public pieChart!: Chart<"pie", number[], string>;
    public error!: string;

    ngOnChanges() {
        if (!this.countries.length) {
            return;
        }
        const sumOfAllMedalsYears = this.countries.map((c) =>
            c.participations
                .map((e) => e.medalsCount)
                .reduce((acc, i) => acc + i, 0)
        );
        this.buildPieChart(this.countries, sumOfAllMedalsYears);
    }

    // to component
    buildPieChart(countries: Country[], sumOfAllMedalsYears: number[]) {
        if (this.pieChart) {
            this.pieChart.destroy();
        }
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
                aspectRatio: 1.25,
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
