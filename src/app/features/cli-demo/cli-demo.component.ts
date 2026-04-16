// =============================================================
// CliDemoComponent - Angular CLI Commands Reference
// =============================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';

interface CliCommand {
  command: string;
  description: string;
  example?: string;
  category: 'project' | 'generate' | 'build' | 'test' | 'other';
}

@Component({
  selector: 'app-cli-demo',
  standalone: true,
  imports: [CardComponent, TitleCasePipe],
  templateUrl: './cli-demo.component.html',
  styleUrl: './cli-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CliDemoComponent {

  activeCategory = signal<string>('all');

  categories = ['all', 'project', 'generate', 'build', 'test', 'other'];

  commands: CliCommand[] = [
    // Project commands
    {
      command: 'ng new my-app',
      description: 'Create a new Angular workspace and project',
      example: 'ng new angular-training-app --routing --style=scss --standalone',
      category: 'project',
    },
    {
      command: 'ng serve',
      description: 'Build and serve the app locally with live reload',
      example: 'ng serve --port 4200 --open',
      category: 'project',
    },
    {
      command: 'ng version',
      description: 'Display Angular CLI, Angular core, and Node.js versions',
      example: 'ng version',
      category: 'project',
    },
    // Generate commands
    {
      command: 'ng generate component',
      description: 'Generate a new standalone component',
      example: 'ng g c features/my-feature --standalone',
      category: 'generate',
    },
    {
      command: 'ng generate service',
      description: 'Generate a new injectable service',
      example: 'ng g s core/services/user',
      category: 'generate',
    },
    {
      command: 'ng generate pipe',
      description: 'Generate a new pipe',
      example: 'ng g p shared/pipes/truncate --standalone',
      category: 'generate',
    },
    {
      command: 'ng generate directive',
      description: 'Generate a new directive',
      example: 'ng g d shared/directives/highlight --standalone',
      category: 'generate',
    },
    {
      command: 'ng generate guard',
      description: 'Generate a route guard',
      example: 'ng g guard core/guards/auth',
      category: 'generate',
    },
    // Build commands
    {
      command: 'ng build',
      description: 'Compile the app into output directory (dist/)',
      example: 'ng build --configuration production',
      category: 'build',
    },
    {
      command: 'ng build --watch',
      description: 'Build in watch mode — rebuilds on file changes',
      example: 'ng build --watch --configuration development',
      category: 'build',
    },
    // Test commands
    {
      command: 'ng test',
      description: 'Run unit tests via Karma/Jest',
      example: 'ng test --watch=false --browsers=ChromeHeadless',
      category: 'test',
    },
    {
      command: 'ng e2e',
      description: 'Run end-to-end tests',
      example: 'ng e2e',
      category: 'test',
    },
    // Other
    {
      command: 'ng lint',
      description: 'Run linting tools (ESLint) on the project',
      example: 'ng lint --fix',
      category: 'other',
    },
    {
      command: 'ng update',
      description: 'Update Angular packages and dependencies',
      example: 'ng update @angular/core @angular/cli',
      category: 'other',
    },
    {
      command: 'ng add',
      description: 'Add a third-party package with ng-add support',
      example: 'ng add @angular/material',
      category: 'other',
    },
  ];

  get filteredCommands(): CliCommand[] {
    const cat = this.activeCategory();
    return cat === 'all' ? this.commands : this.commands.filter(c => c.category === cat);
  }

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      console.log('[CliDemo] Copied to clipboard:', text);
    });
  }
}
