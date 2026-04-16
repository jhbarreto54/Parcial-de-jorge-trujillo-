import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { StoreService, Product } from '../../services/store.service';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule]
})
export class HistorialPage implements OnInit {
  public history: Product[] = [];

  constructor(private store: StoreService) {}

  ngOnInit() {
    this.store.history$.subscribe((items) => {
      this.history = items;
    });
  }
}
