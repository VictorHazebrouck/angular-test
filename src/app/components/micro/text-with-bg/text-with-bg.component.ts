import { Component, Input } from "@angular/core";

@Component({
    selector: "app-text-with-bg",
    standalone: true,
    templateUrl: "./text-with-bg.component.html",
    styleUrls: ["./text-with-bg.component.scss"],
})
export class TextWithBgComponent {
    @Input() text = "";
}
