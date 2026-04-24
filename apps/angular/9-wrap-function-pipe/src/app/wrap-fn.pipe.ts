import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wrapFn',
  standalone: true,
})
export class WrapFnPipe implements PipeTransform {
  transform<R, F extends (...args: any[]) => R>(
    fn: F,
    ...args: Parameters<F>
  ): R {
    return fn(...args);
  }
}
