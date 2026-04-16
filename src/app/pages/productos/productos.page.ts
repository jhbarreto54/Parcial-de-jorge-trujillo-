import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonIcon, IonSpinner, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { StoreService, Product } from '../../services/store.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [IonButton, IonContent, IonHeader, IonIcon, IonSpinner, IonTitle, IonToolbar, CommonModule]
})
export class ProductosPage implements OnInit {
  public products: Product[] = [];
  public loading = false;
  public errorMessage = '';
  public cartCount = 0;
  public historyCount = 0;
  public cartTotal = 0;

  constructor(private http: HttpClient, private store: StoreService, private router: Router) {}

  ngOnInit() {
    this.loadProducts();
    this.store.cart$.subscribe((cart) => {
      this.cartCount = cart.length;
      this.cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
    });
    this.store.history$.subscribe((history) => {
      this.historyCount = history.length;
    });
  }

  loadProducts(event?: any) {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<Product[]>('https://fakestoreapi.com/products').subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        event?.target?.complete();
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar los productos. Revisa tu conexión e intenta de nuevo.';
        this.loading = false;
        event?.target?.complete();
      },
    });
  }

  refresh(event: any) {
    this.loadProducts(event);
  }

  addToCart(product: Product) {
    this.store.addToCart(product);
  }

  goToDetail(product: Product) {
    this.router.navigate(['/producto-detalle', product.id]);
  }

  goToCart() {
    this.router.navigate(['/carrito']);
  }

  goToHistory() {
    this.router.navigate(['/historial']);
  }
}
