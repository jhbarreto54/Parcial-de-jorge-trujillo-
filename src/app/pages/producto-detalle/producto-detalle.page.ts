import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { StoreService, Product } from '../../services/store.service';

@Component({
  selector: 'app-producto-detalle',
  templateUrl: './producto-detalle.page.html',
  styleUrls: ['./producto-detalle.page.scss'],
  standalone: true,
  imports: [IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar, CommonModule]
})
export class ProductoDetallePage implements OnInit {
  public product?: Product;
  public loading = false;
  public errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private store: StoreService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id || Number.isNaN(id)) {
      this.errorMessage = 'Producto no válido';
      return;
    }

    this.loadProduct(id);
  }

  loadProduct(id: number) {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<Product>(`https://fakestoreapi.com/products/${id}`).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar el producto. Intenta de nuevo.';
        this.loading = false;
      },
    });
  }

  addToCart() {
    if (!this.product) {
      return;
    }
    this.store.addToCart(this.product);
  }

  goBack() {
    this.router.navigate(['/productos']);
  }
}
