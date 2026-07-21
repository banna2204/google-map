import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeoCoderService {

  constructor(private http : HttpClient) { }

  getCordinates(address:string){
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(address)}&limit=5`;
    return this.http.get<any>(url).pipe(
      map(response => {
        return response.features.map((feature: any) => ({
          lat: feature.geometry.coordinates[1], 
          lng: feature.geometry.coordinates[0],
        }));
      })
    );
  }
}
