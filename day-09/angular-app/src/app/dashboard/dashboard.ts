import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Facility } from '../models/facility';
import { Inspection } from '../models/inspection';

import { FacilityService } from '../services/facility';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  searchText = '';
  selectedStatus = 'All';
  sortOrder = 'asc';

  selectedFacility: Facility | null = null;

  inspectorName = '';
  inspectionDate = '';
  selectedLocation = '';
  cleanliness = 0;
  odor = 0;
  waste = 'Low';
  water = 'Available';

  message = '';

  facilities: Facility[] = [];
  inspections: Inspection[] = this.loadInspections();

  apiData: any[] = [];
  apiLoading = false;
  apiError = '';

  constructor(
    private facilityService: FacilityService,
    private apiService: ApiService
  ) {
    this.facilities = this.facilityService.getFacilities();
  }

  ngOnInit() {
    this.loadApiData();
  }

  loadApiData() {

    this.apiLoading = true;
    this.apiError = '';

    this.apiService.getData().subscribe({

      next: (data) => {
        this.apiData = data;
        this.apiLoading = false;
      },

      error: () => {
        this.apiError = 'Unable to load API data.';
        this.apiLoading = false;
      }

    });
  }

  loadInspections(): Inspection[] {
    const savedData = localStorage.getItem('inspections');

    return savedData ? JSON.parse(savedData) : [];
  }

  saveInspections() {
    localStorage.setItem(
      'inspections',
      JSON.stringify(this.inspections)
    );
  }

  get filteredFacilities(): Facility[] {

    let result = this.facilities.filter(facility => {

      const matchesSearch = facility.location
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'All' ||
        facility.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });

    result.sort((a, b) => {
      return this.sortOrder === 'asc'
        ? a.location.localeCompare(b.location)
        : b.location.localeCompare(a.location);
    });

    return result;
  }

  viewDetails(facility: Facility) {
    this.selectedFacility = facility;
  }

  closeDetails() {
    this.selectedFacility = null;
  }

  addInspection() {

    if (
      !this.inspectorName.trim() ||
      !this.inspectionDate ||
      !this.selectedLocation ||
      this.cleanliness < 0 ||
      this.cleanliness > 100 ||
      this.odor < 0 ||
      this.odor > 100
    ) {
      this.message = 'Please enter valid inspection details.';
      return;
    }

    const inspection: Inspection = {
      inspector: this.inspectorName,
      date: this.inspectionDate,
      location: this.selectedLocation,
      cleanliness: this.cleanliness,
      odor: this.odor,
      waste: this.waste,
      water: this.water
    };

    this.inspections.push(inspection);

    this.saveInspections();

    this.message = 'Inspection added successfully!';

    this.inspectorName = '';
    this.inspectionDate = '';
    this.selectedLocation = '';
    this.cleanliness = 0;
    this.odor = 0;
    this.waste = 'Low';
    this.water = 'Available';
  }
}