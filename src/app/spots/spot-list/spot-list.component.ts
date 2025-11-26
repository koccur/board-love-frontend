import { Component, OnInit } from '@angular/core';
import { SpotService } from '../spots.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { UsersService } from './../../users/users.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-spot-list',
  templateUrl: './spot-list.component.html',
  standalone: false,
  styleUrls: ['./spot-list.component.scss']
})
export class SpotListComponent implements OnInit {
  mySpotsSearchText = '';
  filteredFavSpots = [];
  searchText = '';
  filteredSpots = [];
  map;

  constructor(private spotService: SpotService,
    private userService: UsersService,
  ) { }

  ngOnInit(): void {
    this.spotService.getSpots(this.searchText).subscribe((data) => {
      this.filteredSpots = [...data];
      this.fillMapMarkers();
    });
    this.userService.getFavSpots(this.mySpotsSearchText).subscribe((data) => {
      this.filteredFavSpots = [...data]
    })

    this.map = L.map('map').setView([54.52750199346242, 18.49399826733607], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    } as L.TileLayerOptions).addTo(this.map);
  };

  setCenterOnMarker(lat,lng) {
    this.map.setView(new L.LatLng(lat,lng), 17);
  }

  filterSpots() {
    this.spotService.getSpots(this.searchText.toLowerCase()).pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe((data) => {
      this.filteredSpots = data;
    })
  }
  filterFavSpots() {
    this.userService.getFavSpots(this.mySpotsSearchText.toLowerCase()).pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe((data) => {
      this.filteredFavSpots = data;
    })
  }

  private fillMapMarkers() {
    this.filteredSpots.forEach(spot=>{
      L.marker([spot.locationLat,spot.locationLng], {
        title: spot.name,
        icon: new L.Icon({
          iconSize: [50, 41],
          iconAnchor: [13, 41],
          iconUrl: 'red.svg',

        }),
      }).addTo(this.map);
    })
  }
}