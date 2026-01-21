import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../services/property';
import { Property } from '../../models/property.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './property-detail.html'
})
export class PropertyDetailComponent implements OnInit {

  property?: Property;

  constructor(
    private route: ActivatedRoute,
    private propertyService: PropertyService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.propertyService.getPropertyById(id)
      .subscribe((data: Property | undefined) => {
        this.property = data;
      });
  }
}
