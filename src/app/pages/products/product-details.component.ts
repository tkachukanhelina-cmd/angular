import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { products } from './products';
import { CartService } from '../../services/cart.service';
@Component({
  standalone: true,
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css'],
})
export class ProductDetailsComponent {
  product: any;

  constructor(private route: ActivatedRoute, private cart: CartService) {
    const id = Number(this.route.snapshot.paramMap.get('productId'));
    this.product = products.find(p => p.id === id);
  }

  addToCart() {
    this.cart.addToCart(this.product);
    alert('Додано в кошик!');
  }
}