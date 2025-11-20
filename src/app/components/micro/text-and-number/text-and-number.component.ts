import { Component, Input } from "@angular/core";

@Component({
    selector: "app-text-and-number",
    standalone: true,
    templateUrl: "./text-and-number.component.html",
    styleUrls: ["./text-and-number.component.scss"],
})
export class TextAndNumberComponent {
    @Input() text = "";
    @Input() number = 0;
}
