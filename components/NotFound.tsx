'use client';

import React from 'react';

interface PokemonNotFoundProps {
    searchQuery?: string;
}

const PokemonNotFound = ({ searchQuery }: PokemonNotFoundProps) => {
    return (
        <div className="max-w-md mx-auto text-center py-12">
            <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-4">
                    <span className="text-4xl">🔍</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Pokémon Not Found</h2>
                {searchQuery && (
                    <p className="text-gray-600 mb-4">
                        No Pokémon found with the name "{searchQuery}"
                    </p>
                )}
                <p className="text-gray-500 text-sm">
                    Please check the spelling or try searching for a different Pokémon.
                </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold mb-2">Search Tips:</h3>
                <ul className="text-sm space-y-1">
                    <li>• Try searching with exact Pokémon names</li>
                    <li>• Use proper capitalization (e.g., "Pikachu")</li>
                    <li>• Check for typos in the name</li>
                </ul>
            </div>
        </div>
    );
};

export default PokemonNotFound;