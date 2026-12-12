import { Component } from "@angular/core";
// import { RouterLink } from "@angular/router";
import { AboutPage } from "./about-page/about-page";
@Component({
  imports: [ AboutPage],
  selector: "app-public",
  styleUrl: "./public.scss",
  templateUrl: "./public.html",
})
export class Public {}
