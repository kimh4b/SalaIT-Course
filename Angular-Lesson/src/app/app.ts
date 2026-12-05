import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Course {
  id: number,
  name: string,
  price: number
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular-Lesson');

  courses: Course[] = [
    {id: 1, name: "Angular", price: 100},
    {id: 2, name: "Nest Js", price: 200},
    {id: 3, name: "Typescript", price: 300},
  ]
}
