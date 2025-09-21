'use client';

import React from 'react';

import { Card, CardContent } from '@/components/ui/card';
import {Pokemon} from "@/types/pokemons";
import Image from "next/image";
import PokemonAttacks from "@/components/PokemonAttacks";

interface PokemonCardProps {
    pokemon: Pokemon;
}

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
    return (
        <div className="space-y-6">

            <Card className="border-0 shadow-sm">
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        <div className="text-center lg:text-left">
                            <div className="w-64 h-64 mx-auto lg:mx-0 mb-6 bg-gray-50 rounded-2xl flex items-center justify-center">
                                <Image
                                    src={pokemon.image}
                                    alt={pokemon.name}
                                    className="object-contain"
                                    width={192}
                                    height={192}
                                />
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                                    #{pokemon.number.padStart(3, '0')}
                                </p>
                                <h1 className="text-4xl font-bold text-gray-900 capitalize">
                                    {pokemon.name}
                                </h1>
                                <p className="text-lg text-gray-600">{pokemon.classification}</p>

                                <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-3">
                                    {pokemon.types.map((type) => (
                                        <span
                                            key={type}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium border"
                                        >
                                          {type}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>


                        <div className="space-y-6">
                            {/* Physical Stats */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Physical Attributes</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="border rounded-lg p-4">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Weight</p>
                                        <p className="text-lg font-semibold text-gray-900">
                                            {pokemon.weight.minimum} - {pokemon.weight.maximum}
                                        </p>
                                    </div>
                                    <div className="border rounded-lg p-4">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Height</p>
                                        <p className="text-lg font-semibold text-gray-900">
                                            {pokemon.height.minimum} - {pokemon.height.maximum}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Combat Stats</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="border rounded-lg p-4">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Max CP</p>
                                        <p className="text-2xl font-bold text-gray-900">{pokemon.maxCP.toLocaleString()}</p>
                                    </div>
                                    <div className="border rounded-lg p-4">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Max HP</p>
                                        <p className="text-2xl font-bold text-gray-900">{pokemon.maxHP.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Flee Rate */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Flee Rate</h3>
                                <div className="border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-500">Escape Probability</span>
                                        <span className="text-sm font-semibold text-gray-900">
                      {(pokemon.fleeRate * 100).toFixed(1)}%
                    </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-gray-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${pokemon.fleeRate * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Type Effectiveness */}
            <Card className="border-0 shadow-sm">
                <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Type Effectiveness</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resistant To</h3>
                            <div className="flex flex-wrap gap-2">
                                {pokemon.resistant.map((resistance) => (
                                    <span
                                        key={resistance}
                                        className="px-3 py-2 bg-gray-50 text-gray-700 rounded-md text-sm font-medium border"
                                    >
                                        {resistance}
                                      </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weak Against</h3>
                            <div className="flex flex-wrap gap-2">
                                {pokemon.weaknesses.map((weakness) => (
                                    <span
                                        key={weakness}
                                        className="px-3 py-2 bg-gray-50 text-gray-700 rounded-md text-sm font-medium border"
                                    >
                                        {weakness}
                                      </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {pokemon.attacks && <PokemonAttacks attacks={pokemon.attacks} />}

            {pokemon.evolutions && pokemon.evolutions.length > 0 && (
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Evolutions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pokemon.evolutions.map((evolution) => (
                                <PokemonCard
                                    key={evolution.id}
                                    pokemon={evolution}                                />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default PokemonCard;