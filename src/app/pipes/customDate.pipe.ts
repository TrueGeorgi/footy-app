import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customDate'
})
export class CustomDatePipe implements PipeTransform {

  /**
   * Converts a string in MM/DD/YYYY format to a Date object
   */
  transformToDate(value: string): Date {
    const [month, day, year] = value.split('/').map(Number);
    return new Date(year, month - 1, day);
  }

  /**
   * Converts a string in MM/DD/YYYY format to a formatted string DD/MM/YYYY
   */
  transformToStringEu(value: string): string {
    const date = this.transformToDate(value);
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();

    return `${dd}/${mm}/${yyyy}`;
  }

  /**
   * Optional: Pipe transform entry point
   * By default returns string, but you could allow an argument to get Date
   */
  transform(value: string, asDate: boolean = false): string | Date | null {
    return asDate ? this.transformToDate(value) : this.transformToStringEu(value);
  }

}
