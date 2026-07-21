import { Component, OnInit } from '@angular/core';
import { MapDirectionsService } from '@angular/google-maps';
import { GoogleMap } from '@angular/google-maps';
import { ViewChild } from '@angular/core';
import {  map, Observable } from 'rxjs';
import { GeoCoderService } from './geo-coder.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(private geoCoderSerive: GeoCoderService, private mapDirectionsService: MapDirectionsService) { }

  zoom = 13;
  distance: string = '';
  duration: string = '';
  origin: string = '';
  destination: string = '';
  loader : boolean = false;

  center: google.maps.LatLngLiteral = {
    lat: 22.7193,
    lng: 75.8595
  };
  
  directionsOptions: google.maps.DirectionsRendererOptions = {
    suppressMarkers: true,
  };

  originMarkerOptions: google.maps.MarkerOptions = {
    icon: {
      url: 'https://c8.alamy.com/comp/2RDTRHC/location-pin-map-icon-flat-design-vector-illustration-sign-on-a-transparent-background-2RDTRHC.jpg',
      scaledSize: new google.maps.Size(25, 25)
    }
  };

  destinationMarkerOptions: google.maps.MarkerOptions = {
    icon: {
      url: 'https://cdn5.vectorstock.com/i/1000x1000/20/49/location-pin-icon-on-transparent-location-pin-vector-20942049.jpg',
      scaledSize: new google.maps.Size(25, 25)
    }
  };

  findAddress() {
    if(!this.origin.trim() || !this.destination.trim()){
      return alert('Please write valid address!!')
    }
    // if(this.address.trim().length==0) return;
    // this.geoCoderSerive.getCordinates(this.address).subscribe({
    //   next : (response) => {
    //     this.center = {
    //     lat: response[1].lat,
    //     lng: response[1].lng
    //   };
    //   },
    //   error : (error) => {
    //     console.log(error);
    //   }
    // })

    // const geocoder = new google.maps.Geocoder();
    // geocoder.geocode({ address: this.destination }, (results, status) => {
    //   if (status === 'OK' && results && results.length > 0) {

    //     const location = results[0].geometry.location;

    //     this.center = {
    //       lat: location.lat(),
    //       lng: location.lng()
    //     };

    //     this.zoom = 15;

    //   } else {
    //     alert('Address not found');
    //   }

    // }
    // );

    const request: google.maps.DirectionsRequest = {
      origin: `${this.origin}, India`,
      destination: `${this.destination}, India`,
      travelMode: google.maps.TravelMode.DRIVING
    };

    this.directionsResults$ = this.mapDirectionsService.route(request).pipe(
      map(response => {
        if (response.status === google.maps.DirectionsStatus.OK && response.result) {
          const leg = response.result.routes[0]?.legs[0];
          this.distance = leg?.distance?.text || '';
          this.duration = leg?.duration?.text || '';
          return response.result;
        }
        return undefined;
      })
    );

  }
  // constructor(private directionsService: MapDirectionsService) {}
  directionsResults$: Observable<google.maps.DirectionsResult | undefined> | undefined;

  ngOnInit() {
    // const request: google.maps.DirectionsRequest = {
    //   origin: 'Indore, MP',
    //   destination: 'Ujjain, MP',
    //   travelMode: google.maps.TravelMode.DRIVING
    // };

    // this.directionsResults$ = this.mapDirectionsService.route(request).pipe(
    //   map(response => {
    //     if (response.status === google.maps.DirectionsStatus.OK && response.result) {
    //       const leg = response.result.routes[0]?.legs[0];
    //       this.distance = leg?.distance?.text || '';
    //       this.duration = leg?.duration?.text || '';
    //       return response.result;
    //     }
    //     return undefined;
    //   })
    // );
  }

  getCurrentLocation() {
    this.loader = true;
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        const geocoder = new google.maps.Geocoder();

        geocoder.geocode({ location: newCoords }, (results, status) => {
          if (status === 'OK' && results && results.length > 0) {

            this.origin = results[0].formatted_address;
            if (this.destination) {
              this.findAddress()
            }
          } else {
            alert('Coordinates not found or invalid');
          }
        });
        this.loader = false;
      },
      (error) => {
        console.log(error)
        this.loader = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }
}