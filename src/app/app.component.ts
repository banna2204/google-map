import { Component, OnInit } from '@angular/core';
import { MapDirectionsService } from '@angular/google-maps';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  address:string=''
  center = { lat: 22.7196, lng: 75.8577 };

  findAddress() {
    console.log(this.address)
    let geocoder = new google.maps.Geocoder();
     Observable.create((observer:any) => {
      console.log("test")
      geocoder.geocode({
        'address': this.address
      }, (results:any, status:any) => {
        if (status == google.maps.GeocoderStatus.OK) {
          observer.next(results[0].geometry.location);
          observer.complete();
        } else {
          console.log('Error: ', results, ' & Status: ', status);
          observer.error();
        }
      });
    });
  }

  // constructor(private directionsService: MapDirectionsService) {}

  ngOnInit() {
  //   console.log(this.center)

    // this.directionsService.route(request).subscribe({
      // next: (response) => {
      //   if (response.status === 'OK' && response.result) {
      //     this.directionsResults = response.result;
          
      //     const leg = response.result.routes[0]?.legs[0];
      //     this.distance = leg?.distance?.text || '';
      //     this.duration = leg?.duration?.text || '';
      //   }
      // },
      // error: (err) => {
      //   console.error('Directions request failed:', err);
      // }
    // });
  } 
}
