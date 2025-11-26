import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {

  constructor() { }

  /**
   * Returns an Observable that emits the user's current position.
   */
  getCurrentPosition(): Observable<GeolocationPosition> {
    return new Observable((observer) => {
      // Check if the Geolocation API is supported by the browser.
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          // Success callback: Emits the position and completes the observable.
          (position: GeolocationPosition) => {
            observer.next(position);
            observer.complete();
          },
          // Error callback: Emits the error.
          (error: GeolocationPositionError) => {
            observer.error(error);
          }
        );
      } else {
        // If the browser doesn't support Geolocation, emit an error.
        observer.error('Geolocation is not available in this browser.');
      }
    });
  }
}
