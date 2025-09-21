'use client';

import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

interface PokemonGridSkeletonProps {
    count?: number;
}

const PokemonGridSkeleton: React.FC<PokemonGridSkeletonProps> = ({ count = 20 }) => {
    return (
        <div className="grid gird-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, index) => (
                <Card key={index} className="bg-white border border-gray-200 overflow-hidden">
                    <CardContent className="p-4">
                        <div className="aspect-square mb-3 flex items-center justify-center bg-gray-50 rounded-lg">
                            <Skeleton className="w-20 h-20 rounded-lg" />
                        </div>

                        <Skeleton className="h-4 w-12 mb-1" />

                        <Skeleton className="h-6 w-24 mb-2" />

                        <div className="flex flex-wrap gap-1 mb-3">
                            <Skeleton className="h-6 w-16 rounded-full" />
                            <Skeleton className="h-6 w-14 rounded-full" />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default PokemonGridSkeleton;