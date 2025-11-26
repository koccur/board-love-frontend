import { CommonModule } from '@angular/common';
import { AfterViewChecked, AfterViewInit, Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { GeolocationService } from '../geolocation.service';
import { Observable, ReplaySubject, take } from 'rxjs';
import { EventGame } from '../events/events.model';
import { EventService } from '../events/events.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('distanceValue') distanceValue:ElementRef;
  isGeolocationOn: boolean = false;
  isCheckedGamesDistance: boolean=false;
  isCheckedGamesFriendsDate: boolean=false;
  userPosition: GeolocationPosition;
  error?: string;
  // todo change for subjects?
  // eventsInArea$: ReplaySubject<EventGame[]>= new ReplaySubject();
  // friendsEvents$: ReplaySubject<EventGame[]>= new ReplaySubject();
  eventsInArea$: Observable<EventGame[]>;
  friendsEvents$: Observable<EventGame[]>;
  distanceFromUser: number = 5;
  dateEventsFriendsUser:number= 1;
  defaultEventsDateFromToday:number=7;
  mockUserId:number=1;
  constructor(private geolocationService: GeolocationService,
    private eventService: EventService
  ) {

  }
  ngAfterViewInit(): void {
    if (this.userPosition) {
      this.eventsInArea$ = this.eventService.getEvents(this.distanceFromUser, this.userPosition.coords.latitude, this.userPosition.coords.longitude);
    }
    this.friendsEvents$ = this.eventService.getEventsByFriendsList(this.mockUserId,this.dateEventsFriendsUser);

  }

  updateDistance(event) {
    // write it in better way
    this.distanceFromUser = this.isCheckedGamesDistance?25:5;
    this.eventsInArea$ = this.eventService.getEvents(this.distanceFromUser, this.userPosition.coords.latitude, this.userPosition.coords.longitude);
  }

  updateFriendsEventsDate() {
    this.dateEventsFriendsUser = this.isCheckedGamesFriendsDate?1:7
    this.friendsEvents$ = this.eventService.getEventsByFriendsList(this.mockUserId,this.dateEventsFriendsUser);
}

  toggleGeolocation(): void {
    this.isGeolocationOn = !this.isGeolocationOn;

    if (this.isGeolocationOn) {
      console.log('Geolocation has been turned ON.');
      this.geolocationService.getCurrentPosition().subscribe({
        next: (pos: GeolocationPosition) => {
          this.userPosition = pos;
          this.eventsInArea$ = this.eventService.getEvents(this.distanceFromUser, this.userPosition.coords.latitude, this.userPosition.coords.longitude);

        },
        error: (err) => {
          this.handleError(err);
        }
      });
    } else {
      console.log('Geolocation has been turned OFF.');
      // Example: this.geolocationService.stopTracking();
      this.userPosition = null;
    }
  }

  private handleError(error: GeolocationPositionError | string): void {
    if (typeof error === 'string') {
      this.error = error;
      return;
    }
    switch (error.code) {
      case error.PERMISSION_DENIED:
        this.error = "Request for Geolocation was denied. Please enable it in your browser settings.";
        break;
      case error.POSITION_UNAVAILABLE:
        this.error = "Location information is unavailable.";
        break;
      case error.TIMEOUT:
        this.error = "The request to get user location timed out.";
        break;
      default:
        this.error = "An unknown error occurred.";
        break;
    }
  }
}
