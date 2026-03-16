import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

interface Plant {
  name: string;
  category: string;
  price: number;
  image: string;
  contributor: string;
  date: string;
  description: string;
  tags: string[];
  features: string[];
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [ButtonModule, CommonModule, DropdownModule, InputTextModule, IconFieldModule, InputIconModule, FormsModule, TagModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit {
  allPlants: Plant[] = [];
  plants: Plant[] = [];

  tagOptions = [
    { label: 'All Tags', value: null },
    { label: 'Indoor', value: 'Indoor' },
    { label: 'Outdoor', value: 'Outdoor' },
    { label: 'Succulent', value: 'Succulent' },
    { label: 'Rare', value: 'Rare' },
    { label: 'Tropical', value: 'Tropical' },
    { label: 'Low Light', value: 'Low Light' }
  ];
  selectedTag: string | null = null;

  sortOptions = [
    { label: 'Default', value: null },
    { label: 'Price: Low to High', value: 'asc' },
    { label: 'Price: High to Low', value: 'desc' },
    { label: 'Name: A-Z', value: 'name-asc' },
    { label: 'Name: Z-A', value: 'name-desc' }
  ];
  selectedSort: string | null = null;

  searchQuery = '';

  ngOnInit() {
    this.allPlants = [
      {
        name: 'Monstera Deliciosa',
        category: 'Indoor',
        price: 45,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '01-Jan-2026',
        description: 'A stunning tropical plant with distinctive split leaves, perfect for indoor spaces.',
        tags: ['Indoor', 'Tropical', 'Low Light'],
        features: ['Air Purifying', 'Easy Care']
      },
      {
        name: 'Fiddle Leaf Fig',
        category: 'Indoor',
        price: 60,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '15-Feb-2026',
        description: 'Elegant violin-shaped leaves bring a dramatic presence to any room.',
        tags: ['Indoor', 'Tropical'],
        features: ['Statement Plant', 'Bright Light']
      },
      {
        name: 'Snake Plant',
        category: 'Indoor',
        price: 30,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '10-Mar-2026',
        description: 'Nearly indestructible succulent with striking upright leaves. Thrives on neglect.',
        tags: ['Indoor', 'Low Light', 'Succulent'],
        features: ['Air Purifying', 'Low Maintenance']
      },
      {
        name: 'Jade Plant',
        category: 'Succulent',
        price: 25,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '05-Jan-2026',
        description: 'A classic succulent symbolizing good luck and prosperity.',
        tags: ['Indoor', 'Succulent'],
        features: ['Compact', 'Drought Tolerant']
      },
      {
        name: 'Bird of Paradise',
        category: 'Outdoor',
        price: 80,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '20-Feb-2026',
        description: 'Tropical beauty with large banana-like leaves that adds an exotic flair.',
        tags: ['Outdoor', 'Tropical'],
        features: ['Full Sun', 'Fast Growing']
      },
      {
        name: 'Philodendron Pink Princess',
        category: 'Rare',
        price: 150,
        image: 'assets/plant_catalog.png',
        contributor: 'Swat Botanica',
        date: '28-Mar-2026',
        description: 'Highly sought-after rare plant with stunning pink variegation on dark leaves.',
        tags: ['Indoor', 'Rare', 'Tropical'],
        features: ['Collector Item', 'Medium Light']
      }
    ];
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.allPlants];

    // Filter by tag
    if (this.selectedTag) {
      filtered = filtered.filter(p => p.tags.includes(this.selectedTag!));
    }

    // Filter by search
    if (this.searchQuery && this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (this.selectedSort === 'asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (this.selectedSort === 'desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (this.selectedSort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.selectedSort === 'name-desc') {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    this.plants = filtered;
  }

  onTagChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.applyFilters();
  }

  onSearch() {
    this.applyFilters();
  }
}
