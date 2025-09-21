import React from 'react';
import Link from "next/link";
import {Card, CardContent} from "@/components/ui/card";
import {Pokemon} from "@/types/pokemons";
import Image from "next/image";

interface PokemonGridCardProps {
    pokemon: Pokemon;
}

const PokemonGridCard = ({ pokemon} : PokemonGridCardProps) => {
    return (
        <Link href={`/pokemons/${pokemon.name.toLowerCase()}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white border border-gray-200 overflow-hidden">
                <CardContent className="p-4">

                    <div className="aspect-square mb-3 flex items-center justify-center bg-gray-50 rounded-lg">
                        {pokemon.image ? (
                            <Image
                                src={pokemon.image}
                                alt={pokemon.name}
                                className="object-contain"
                                width={100}
                                height={100}
                            />
                        ) : (
                            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                                <span className="text-gray-500 text-2xl">?</span>
                            </div>
                        )}
                    </div>

                    <p className="text-sm text-gray-500 font-medium mb-1">
                        #{pokemon.number.padStart(3, '0')}
                    </p>

                    <h3 className="text-lg font-bold text-gray-800 mb-2 capitalize">
                        {pokemon.name}
                    </h3>

                    <div className="flex flex-wrap gap-1 mb-3">
                        {pokemon.types.map((type) => (
                            <span
                                key={type}
                                className={`px-2 py-1 rounded-full text-xs font-medium text-white ${
                                    'bg-gray-500'
                                }`}
                            >
                                {type}
                            </span>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <div>
                            <span className="font-medium">CP:</span> {pokemon.maxCP}
                        </div>
                        <div>
                            <span className="font-medium">HP:</span> {pokemon.maxHP}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};

export default PokemonGridCard;