import { Component, inject, Input, OnChanges } from "@angular/core";
import Chart from "chart.js/auto";
import { Country } from "src/app/models/country.model";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-chart-lines",
    templateUrl: "./chart-lines.component.html",
    styleUrls: ["./chart-lines.component.scss"],
    standalone: true,
})
export class ChartLinesComponent implements OnChanges {
    private countryService = inject(CountryService);

    @Input() country?: Country;

    public lineChart!: Chart<"line", string[], number>;
    public error!: string;

    ngOnChanges() {
        if (!this.country) {
            return;
        }
        const years = this.country.participations.map((i) => i.year) ?? [];
        const medals = this.country.participations.map((i) =>
            i.medalsCount.toString()
        );

        this.buildChart(years, medals);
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
