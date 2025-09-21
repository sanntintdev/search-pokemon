'use client';

import React from 'react';

import { Card, CardContent } from '@/components/ui/card';
import {Attacks} from "@/types/pokemons";

interface PokemonAttacksProps {
    attacks: Attacks;
}

const PokemonAttacks = ({ attacks }: PokemonAttacksProps) => {
    return (
        <Card className="border-0 shadow-sm">
            <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Attack Moves</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Fast Attacks */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Fast Attacks</h3>
                        <div className="space-y-3">
                            {attacks.fast.map((attack, index) => (
                                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{attack.name}</h4>
                                            <p className="text-sm text-gray-600">{attack.type} Type</p>
                                        </div>
                                        <div className="text-right">
                      <span className="inline-block px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-medium">
                        {attack.damage} DMG
                      </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Special Attacks */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Special Attacks</h3>
                        <div className="space-y-3">
                            {attacks.special.map((attack, index) => (
                                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{attack.name}</h4>
                                            <p className="text-sm text-gray-600">{attack.type} Type</p>
                                        </div>
                                        <div className="text-right">
                      <span className="inline-block px-2 py-1 bg-gray-800 text-white rounded text-sm font-medium">
                        {attack.damage} DMG
                      </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default PokemonAttacks;