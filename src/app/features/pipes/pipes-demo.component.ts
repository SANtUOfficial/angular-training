// =============================================================
// PipesDemoComponent - Built-in & Custom Pipes
//
// Pipes transform displayed values in templates.
// Syntax: {{ value | pipeName:arg1:arg2 }}
//
// Built-in pipes covered:
//  - DatePipe       (date)
//  - UpperCasePipe  (uppercase)
//  - LowerCasePipe  (lowercase)
//  - TitleCasePipe  (titlecase)
//  - CurrencyPipe   (currency)
//  - DecimalPipe    (number)
//  - PercentPipe    (percent)
//  - JsonPipe       (json)
//  - SlicePipe      (slice)
//  - AsyncPipe      (async) — covered in notes
//
// Custom pipe:
//  - TruncatePipe   (truncate) — defined in shared/pipes/
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {
  DatePipe,
  UpperCasePipe,
  LowerCasePipe,
  TitleCasePipe,
  CurrencyPipe,
  DecimalPipe,
  PercentPipe,
  JsonPipe,
  SlicePipe,
} from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  // All pipes imported individually (standalone style)
  imports: [
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    SlicePipe,
    CardComponent,
    TruncatePipe, // our custom pipe
  ],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipesDemoComponent {

  // Date pipe demo
  today = new Date();
  birthdate = new Date('1990-05-15');

  // String pipes demo
  rawText = 'the quick brown fox jumps over the lazy dog';
  longText = 'Angular is a platform and framework for building single-page client applications using HTML and TypeScript. Angular is written in TypeScript. It implements core and optional functionality as a set of TypeScript libraries.';

  // Currency pipe demo
  price = signal(1234.5);
  discount = signal(0.15); // 15%

  // Number / percent
  ratio = 0.7345;
  largeNumber = 1234567.89;
  pi = Math.PI;

  // JSON pipe demo (useful for debugging)
  debugObject = {
    name: 'Angular Training',
    version: 19,
    features: ['Signals', 'Standalone', 'Control Flow'],
    meta: { author: 'GlobalLogic', year: 2024 },
  };

  // Slice pipe demo
  fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape'];
  sliceStart = signal(0);
  sliceEnd = signal(4);

  // Truncate demo
  truncateLimit = signal(60);

  incrementPrice(): void { this.price.update(p => p + 100); }
  decrementPrice(): void { this.price.update(p => Math.max(0, p - 100)); }
}
