'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@apollo/client/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {GET_POKEMON_WITH_EVOLUTIONS} from "@/lib/apollo/quries";
import {PokemonQueryData, PokemonQueryVariables} from "@/types/pokemons";
import PokemonCard from "@/components/PokemonCard";
import PokemonNotFound from "@/components/NotFound";
import NotFound from "@/components/NotFound";
import {ChevronLeftIcon, ChevronsLeftRightEllipsis} from "lucide-react";

export default function PokemonDetailPage() {
    const params = useParams();
    const pokemonName = params.name as string;

    const { data, loading } = useQuery<PokemonQueryData, PokemonQueryVariables>(GET_POKEMON_WITH_EVOLUTIONS, {
        variables: { name: pokemonName?.toLowerCase() },
        skip: !pokemonName,
        errorPolicy: 'all',
    });

    const pokemon = data?.pokemon;

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                {/* Header with Back Button */}
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="outline" className="mb-4">
                            <ChevronLeftIcon />
                            Back to Poké
                        </Button>
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        {pokemon ? pokemon.name : 'Pokémon Details'}
                    </h1>
                </div>

                {/* Pokemon Details */}
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2"></div>
                        </div>
                    ) : pokemon ? (
                        <PokemonCard pokemon={pokemon} />
                    ) : (
                        <NotFound searchQuery={pokemonName} />
                    )}
                </div>
            </div>
        </main>
    );
}
