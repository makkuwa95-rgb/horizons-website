import React from 'react';
import { Button } from '@/components/ui/button';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'resumes', label: 'Resumes' },
  { id: 'cards', label: 'Cards' },
  { id: 'invoices', label: 'Invoices' },
  { id: 'planners', label: 'Planners' },
  { id: 'social', label: 'Social Media' },
  { id: 'branding', label: 'Branding' },
];

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          onClick={() => onCategoryChange(category.id)}
          className={`transition-all duration-200 ${
            selectedCategory === category.id
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          }`}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;