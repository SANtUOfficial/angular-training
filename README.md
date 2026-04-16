# Angular 19 Training App

A comprehensive Angular 19 training project for interns and developers, covering all core Angular concepts using **Standalone Components**, **Signals**, and modern Angular patterns.

---

## Quick Start

```bash
cd angular-training-app
npm install
ng serve
```
Open: http://localhost:4200

---

## Project Structure

```
src/app/
+-- core/
¦   +-- models/user.model.ts
¦   +-- services/user.service.ts
+-- shared/
¦   +-- components/card/
¦   +-- directives/highlight.directive.ts
¦   +-- pipes/truncate.pipe.ts
+-- features/
¦   +-- dashboard/
¦   +-- architecture/
¦   +-- cli-demo/
¦   +-- components/
¦   +-- lifecycle/
¦   +-- templates/
¦   +-- databinding/
¦   +-- control-flow/
¦   +-- pipes/
¦   +-- directives/
¦   +-- standalone/
+-- app.component.ts
+-- app.routes.ts
+-- app.config.ts
```

---

## Topics Covered

### A. Angular Architecture
- Component + Service + DI pattern
- `inject()` function-based DI
- `providedIn: 'root'` singleton services
- Angular Signals for reactive state

### B. Angular CLI
- `ng new`, `ng generate`, `ng build`, `ng serve`, `ng test`
- Shorthand aliases (ng g c, ng g s, etc.)

### C. Components
- `@Input({ required: true })` — receive data from parent
- `@Output()` + `EventEmitter` — send events to parent
- Reusable `CardComponent` with `<ng-content>` projection

### D. Lifecycle Hooks
ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit, ngAfterContentChecked, ngAfterViewInit, ngAfterViewChecked, ngOnDestroy

### E. Templates and Styling
- Inline template vs external template
- Style binding: `[style.color]="textColor"`
- Class binding: `[class.active]="isActive"`
- Template reference variables: `<input #myInput />`
- ViewEncapsulation: Emulated / None / ShadowDom

### F. Data Binding
- Interpolation: `{{ value }}`
- Property binding: `[property]="value"`
- Event binding: `(click)="handler()"`
- Two-way binding: `[(ngModel)]="property"`

### G. Control Flow (Angular 17+)
```html
@if (condition) { } @else { }
@for (item of items; track item.id) { } @empty { }
@switch (value) { @case (x) { } @default { } }
```

### H. Pipes
date, uppercase, lowercase, titlecase, currency, number, percent, json, slice, and custom TruncatePipe

### I. Directives
- ngClass, ngStyle
- Custom HighlightDirective with @HostListener

### J. Standalone Components
- `standalone: true` in @Component, @Pipe, @Directive
- Lazy loading with `loadComponent()`
- Bootstrap with `bootstrapApplication()`

---

## Angular 19 Features Used

| Feature | Usage |
|---------|-------|
| Signals | signal(), computed() for state |
| Standalone API | No NgModules |
| Built-in Control Flow | @if, @for, @switch |
| OnPush CD | ChangeDetectionStrategy.OnPush |
| inject() | Function DI |
| Lazy Loading | loadComponent() in routes |

---

## Commands

```bash
ng serve                              # Start dev server
ng build --configuration production  # Production build
ng g c features/name --standalone    # New component
ng g s core/services/name            # New service
ng lint                               # ESLint
ng test                               # Unit tests
```

---

## Tips for Interns

- Open **DevTools Console** on every page — console.log() calls show internal behavior
- All components use `ChangeDetectionStrategy.OnPush`
- No NgModule is used — this is the modern Angular 17+ approach
- Signals replace Subject/BehaviorSubject for local reactive state

---

*Built for GlobalLogic Internship Training — Angular 19*
