import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl:'./news.component.html',
  styleUrls:[ './news.component.css']
})
export class NewsComponent {
   news = [
    {
      title: '🌍 Angular 18 Released',
      text: 'Команда Angular представила нову версію фреймворку з покращеною продуктивністю та підтримкою Signals.',
      date: '16 жовтня 2025'
    },
    {
      title: '💡 NASA готує нову місію до Місяця',
      text: 'NASA оголосила, що у 2026 році планує відправити новий екіпаж на Місяць у межах програми Artemis.',
      date: '15 жовтня 2025'
    },
    {
      title: '📱 Нові функції у WhatsApp',
      text: 'Додаток отримав можливість редагувати повідомлення протягом 15 хвилин після відправлення.',
      date: '14 жовтня 2025'
    }
  ];
}
