import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { signal } from '@angular/core';

// Global loading state
export const loadingState = signal<boolean>(false);
let activeRequests = 0;

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  // Increment active requests
  activeRequests++;
  updateLoadingState();

  return next(req).pipe(
    finalize(() => {
      // Decrement active requests
      activeRequests--;
      updateLoadingState();
    })
  );
};

function updateLoadingState(): void {
  loadingState.set(activeRequests > 0);
}