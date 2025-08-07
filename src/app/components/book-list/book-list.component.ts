import { Component, OnInit } from '@angular/core';
import { BooksService } from '../../services/books.service';
import { BookCardComponent } from '../book-card/book-card.component';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule,
    BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})

export class BookListComponent implements OnInit {
  books: any[] = [];

  constructor(private booksService: BooksService) {}

  ngOnInit() {
  this.booksService.getDefaultBooks().subscribe(response => {
    this.books = response.items;
  });
}

  // ngOnInit(): void {
  //   this.getBooks('frontend');   
  // }

  getBooks(query: string) {
    this.booksService.searchBooks(query).subscribe(res => {
      this.books = res.items;
    });
  }
}
