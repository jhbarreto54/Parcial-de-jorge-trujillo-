import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
  purchasedAt?: string;
}

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private cartSubject = new BehaviorSubject<Product[]>(this.load('cart'));
  public cart$ = this.cartSubject.asObservable();

  private purchaseHistorySubject = new BehaviorSubject<Product[]>(this.load('history'));
  public history$ = this.purchaseHistorySubject.asObservable();

  get cart() {
    return this.cartSubject.value;
  }

  get history() {
    return this.purchaseHistorySubject.value;
  }

  addToCart(product: Product) {
    const updatedCart = [...this.cart, product];
    this.cartSubject.next(updatedCart);
    this.persist('cart', updatedCart);
  }

  confirmPurchase() {
    if (!this.cart.length) {
      return;
    }

    const purchasedItems = this.cart.map((product) => ({
      ...product,
      purchasedAt: new Date().toLocaleString(),
    }));

    const updatedHistory = [...this.history, ...purchasedItems];
    this.purchaseHistorySubject.next(updatedHistory);
    this.persist('history', updatedHistory);
    this.clearCart();
  }

  removeFromCart(index: number) {
    const updatedCart = this.cart.filter((_, i) => i !== index);
    this.cartSubject.next(updatedCart);
    this.persist('cart', updatedCart);
  }

  clearCart() {
    this.cartSubject.next([]);
    this.persist('cart', []);
  }

  private persist(key: string, items: Product[]) {
    localStorage.setItem(key, JSON.stringify(items));
  }

  private load(key: string): Product[] {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as Product[]) : [];
    } catch {
      return [];
    }
  }
}
