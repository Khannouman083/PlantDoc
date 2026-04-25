'use client';

import { useState } from 'react';
import type { Disease } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { DiseaseCard } from './disease-card';
import { Search } from 'lucide-react';

interface DiseaseListProps {
  allDiseases: Disease[];
}

export default function DiseaseList({ allDiseases }: DiseaseListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDiseases = allDiseases.filter((disease) =>
    disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    disease.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for a disease..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg bg-card pl-10 py-6 text-lg"
        />
      </div>
      {filteredDiseases.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDiseases.map((disease) => (
            <DiseaseCard key={disease.id} disease={disease} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl font-semibold">No diseases found</p>
          <p className="text-muted-foreground">Try adjusting your search term.</p>
        </div>
      )}
    </div>
  );
}
