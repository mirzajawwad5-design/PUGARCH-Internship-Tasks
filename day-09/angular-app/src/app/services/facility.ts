import { Injectable } from '@angular/core';
import { Facility } from '../models/facility';

@Injectable({
  providedIn: 'root'
})
export class FacilityService {

  facilities: Facility[] = [
    {
      id: 'F001',
      location: 'Akola',
      status: 'Good',
      cleanliness: 85,
      odor: 20,
      waste: 'Low',
      water: 'Available'
    },
    {
      id: 'F002',
      location: 'Amravati',
      status: 'Pending',
      cleanliness: 65,
      odor: 45,
      waste: 'Medium',
      water: 'Available'
    },
    {
      id: 'F003',
      location: 'Washim',
      status: 'Good',
      cleanliness: 90,
      odor: 15,
      waste: 'Low',
      water: 'Available'
    },
    {
      id: 'F004',
      location: 'Pune',
      status: 'Pending',
      cleanliness: 55,
      odor: 60,
      waste: 'High',
      water: 'Unavailable'
    }
  ];

  getFacilities(): Facility[] {
    return this.facilities;
  }

  getFacilityById(id: string): Facility | undefined {
    return this.facilities.find(facility => facility.id === id);
  }

}