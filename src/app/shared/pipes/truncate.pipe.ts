// =============================================================
// TruncatePipe - Custom Pipe Example
//
// Key concepts:
//  - @Pipe decorator declares a pipe
//  - standalone: true = no NgModule needed
//  - PipeTransform interface requires implementing transform()
//  - Pure pipes (default) only re-run when input reference changes
// =============================================================

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',    // Template usage: {{ text | truncate:30:'...' }}
  standalone: true,    // No NgModule required
  pure: true,          // Pure = only recalculates when input changes (better performance)
})
export class TruncatePipe implements PipeTransform {

  /**
   * Truncates a string to the given limit and appends a suffix.
   * @param value   - The input string
   * @param limit   - Max character count (default 50)
   * @param suffix  - String appended when truncated (default '...')
   */
  transform(value: string, limit: number = 50, suffix: string = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + suffix;
  }
}
