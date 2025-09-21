'use client';

import React, { useState } from 'react';
import PokemonSearch from "@/components/PokemonSearch";
import PokemonGrid from "@/components/PokemonGrid";

export default function Home() {
    const [searchFilter, setSearchFilter] = useState('');

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <section className="text-center mb-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-4">
                        Pokédex
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Discover and explore the world of Pokémon
                    </p>
                </section>

                <section className="max-w-lg mx-auto mb-8">
                    <PokemonSearch
                        onFilterChange={setSearchFilter}
                        showNavigateButton={true}
                    />
                </section>

                <section className="max-w-7xl mx-auto">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                            All Pokémon
                        </h2>
                        <p className="text-gray-600">
                            Click on any Pokémon to see detailed information, attacks, and evolutions
                        </p>
                    </div>
                    <PokemonGrid
                        limit={150}
                        searchFilter={searchFilter}
                        itemsPerPage={20}
                    />
                </section>
            </div>
        </main>
    );
}
