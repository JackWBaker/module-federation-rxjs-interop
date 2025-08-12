import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NxWelcome } from './nx-welcome';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  imports: [CommonModule, NxWelcome],
  selector: 'app-one-entry',
  template: `<app-nx-welcome></app-nx-welcome>`,
})
export class RemoteEntry {
  testSignal = signal(true);
  testObservable = toObservable(this.testSignal);
}
