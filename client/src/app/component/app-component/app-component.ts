import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../service/item-service';

@Component({
  selector: 'app-app-component',
  imports: [],
  templateUrl: './app-component.html',
  styleUrl: './app-component.css',
})
export class AppComponent implements OnInit{
  items: any[] = []

  constructor(private itemService: ItemService) {}

  ngOnInit(): void {
    this.itemService.getItems().subscribe(data => {
      this.items = data
    })
  }
}
