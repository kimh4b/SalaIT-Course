import {Component} from '@angular/core';

type Blog = {
  title: string,
  subtitle: string,
  description: string,
  backgroundImage: string,
  imageUrl: string,

}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent {

  blogData: Blog[] = [
    {title: "Shibaba", subtitle: "Dog", description: "This is you", backgroundImage: 'https://material.angular.dev/assets/img/examples/shiba1.jpg' ,imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRTKjPfo8v_TEhsYWi_2Yi1TYVWY7_IondEUXyIHQUZNrVwbZtdZuLO5M&s=10",}
  ]
}
