import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'time'
})
export class TimePipe implements PipeTransform {

  transform(
    value: number | null | undefined,
    format: 'hh:mm' | 'human' = 'human'
  ): string {

    if (value == null || isNaN(value)) {
      return format === 'human' ? '0m' : '00:00';
    }

    const hours = Math.floor(value / 60);
    const minutes = value % 60;

    if (format === 'human') {
      if (hours > 0 && minutes > 0) {
        return `${hours}h ${minutes}m`;
      }
      if (hours > 0) {
        return `${hours}h`;
      }
      return `${minutes}m`;
    }

    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}`;
  }

}
