'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import {Pokemon} from "@/types/pokemons";
import Image from "next/image";

interface PokemonEvolutionsProps {
    evolutions: Pokemon[];
}

const PokemonEvolutions = ({ evolutions }: PokemonEvolutionsProps) => {
    const router = useRouter();

    const handleEvolutionClick = (name: string) => {
        router.push(`/pokemons/${name.toLowerCase()}`);
    };

    return (
        <Card className="border-0 shadow-sm">
            <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Evolutions</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {evolutions.map((evolution) => (
                        <div
                            key={evolution.id}
                            onClick={() => handleEvolutionClick(evolution.name)}
                            className="border rounded-lg p-6 cursor-pointer hover:bg-gray-50 hover:shadow-md transition-all duration-200 group"
                        >
                            <div className="text-center">
                                <div className="w-20 h-20 mx-auto mb-4 bg-gray-50 rounded-lg flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                                    <Image
                                        src={evolution.image}
                                        alt={evolution.name}
                                        className="object-contain group-hover:scale-110 transition-transform duration-200"
                                        width={64}
                                        height={64}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                        #{evolution.number.padStart(3, '0')}
                                    </p>
                                    <h3 className="font-semibold text-lg text-gray-900 capitalize group-hover:text-gray-600 transition-colors">
                                        {evolution.name}
                                    </h3>
                                    <p className="text-sm text-gray-600">{evolution.classification}</p>

                                    <div className="flex flex-wrap gap-1 justify-center pt-2">
                                        {evolution.types.map((type) => (
                                            <span
                                                key={type}
                                                className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium border"
                                            >
                                                {type}
                                              </span>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-3 text-xs text-gray-600">
                                        <div>
                                            <span className="font-medium">CP:</span> {evolution.maxCP.toLocaleString()}
                                        </div>
                                        <div>
                                            <span className="font-medium">HP:</span> {evolution.maxHP.toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default PokemonEvolutions;