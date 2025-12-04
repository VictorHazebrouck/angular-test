import { Component, inject, Input, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import Chart from "chart.js/auto";
import { CountryService } from "src/app/services/country.service";

@Component({
    selector: "app-chart-lines",
    templateUrl: "./chart-lines.component.html",
    styleUrls: ["./chart-lines.component.scss"],
    standalone: true,
})
export class ChartLinesComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private countryService = inject(CountryService);

    @Input() countryId = "";
    public lineChart!: Chart<"line", string[], number>;
    public error!: string;

    ngOnInit() {
        // let countryId: string | null = null;

        // this.route.paramMap.subscribe((param) => {
        //     countryId = param.get("countryName");
        // });

        this.countryService.getCountryById(this.countryId || "").subscribe({
            next: (selectedCountry) => {
                if (!selectedCountry) {
                    return;
                }

                const years =
                    selectedCountry?.participations.map((i) => i.year) ?? [];
                const medals =
                    selectedCountry?.participations.map((i) =>
                        i.medalsCount.toString()
                    ) ?? [];

                this.buildChart(years, medals);
            },
            error: (error) => {
                this.error = error.message;
            },
        });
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
