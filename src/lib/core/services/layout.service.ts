import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  mobileSidebarOpen = signal(false);

  toggle(): void {
    this.mobileSidebarOpen.update((open) => !open);
  }

  setOpen(value: boolean): void {
    this.mobileSidebarOpen.set(value);
  }

  close(): void {
    this.mobileSidebarOpen.set(false);
  }
}
