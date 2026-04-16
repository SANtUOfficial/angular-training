// =============================================================
// HighlightDirective - Custom Attribute Directive
//
// Key concepts:
//  - @Directive decorator marks this as a directive
//  - standalone: true = importable without NgModule
//  - Attribute directives modify the appearance/behavior of an element
//  - @Input allows passing data into the directive
//  - HostListener listens to DOM events on the host element
//  - ElementRef gives direct access to the DOM element
// =============================================================

import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]', // Applied as: <p appHighlight>text</p>
  standalone: true,
})
export class HighlightDirective implements OnInit {

  // @Input allows customization from outside: <p [appHighlight]="'yellow'">
  @Input('appHighlight') highlightColor: string = '#ffe08a';
  @Input() defaultColor: string = 'transparent';

  constructor(
    private el: ElementRef,    // Reference to the host DOM element
    private renderer: Renderer2, // Safe way to manipulate DOM (vs direct el.nativeElement)
  ) {}

  ngOnInit(): void {
    // Set default background when directive initializes
    this.setBackground(this.defaultColor);
    console.log('[HighlightDirective] Attached to element:', this.el.nativeElement.tagName);
  }

  // HostListener listens to events on the HOST element (the element using the directive)
  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.setBackground(this.highlightColor);
    console.log('[HighlightDirective] Mouse entered — highlight ON');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.setBackground(this.defaultColor);
    console.log('[HighlightDirective] Mouse left — highlight OFF');
  }

  /** Use Renderer2 for safe DOM manipulation (works with SSR/Web Workers) */
  private setBackground(color: string): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s ease');
  }
}
