// =============================================================
// TemplatesComponent - Templates & Styling Demo
//
// Concepts covered:
//  - Inline template vs external template
//  - Style binding [style.property]
//  - Class binding [class.name]
//  - ViewEncapsulation modes
//  - Template reference variables (#var)
// =============================================================

import {
  Component,
  ChangeDetectionStrategy,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';

// ----- Inline Template Example -----
// This component uses template directly in the decorator (inline)
@Component({
  selector: 'app-inline-template-example',
  standalone: true,
  // template: string — defined INLINE in the component (no separate HTML file)
  template: `
    <div class="inline-demo">
      <span>📝 I am an <strong>inline template</strong> component!</span>
      <p style="color:#64748b; font-size:0.8rem; margin-top:4px">
        Defined via <code>template: '...'</code> in the decorator
      </p>
    </div>
  `,
  // styles: array — inline styles (scoped to this component by default)
  styles: [`
    .inline-demo {
      background: #fef9c3;
      border: 1px solid #fde047;
      border-radius: 6px;
      padding: 0.75rem;
    }
  `],
  // Emulated (default) — Angular adds unique attributes to scope styles
  encapsulation: ViewEncapsulation.Emulated,
})
export class InlineTemplateExampleComponent {}

// ----- Main Templates Demo -----
@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [NgClass, NgStyle, CardComponent, InlineTemplateExampleComponent],
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplatesComponent {

  // Style binding demo
  fontSize = signal(16);
  textColor = signal('#1e293b');
  bgColor = signal('#ffffff');
  isBold = signal(false);
  isItalic = signal(false);

  // Class binding demo
  cardTheme = signal<'primary' | 'success' | 'warning' | 'danger'>('primary');
  isActive = signal(false);
  isHighlighted = signal(false);

  // Toggle helpers (arrow functions are not supported in Angular templates)
  toggleBold() { this.isBold.update(v => !v); }
  toggleItalic() { this.isItalic.update(v => !v); }
  toggleActive() { this.isActive.update(v => !v); }
  toggleHighlighted() { this.isHighlighted.update(v => !v); }

  // Template reference variable demo
  templateRefOutput = signal('');

  // ViewEncapsulation modes description
  encapsulationModes = [
    {
      name: 'Emulated (default)',
      value: 'ViewEncapsulation.Emulated',
      description: 'Angular simulates Shadow DOM by adding unique attributes. Styles are scoped to the component.',
      recommended: true,
    },
    {
      name: 'None',
      value: 'ViewEncapsulation.None',
      description: 'No encapsulation. Styles are global and can affect other components.',
      recommended: false,
    },
    {
      name: 'ShadowDom',
      value: 'ViewEncapsulation.ShadowDom',
      description: 'Uses native browser Shadow DOM. Styles are fully isolated.',
      recommended: false,
    },
  ];

  incrementFont(): void { this.fontSize.update(s => Math.min(s + 2, 32)); }
  decrementFont(): void { this.fontSize.update(s => Math.max(s - 2, 10)); }

  showTemplateRefValue(value: string): void {
    this.templateRefOutput.set(value);
    console.log('[TemplatesComponent] Template ref value:', value);
  }
}
