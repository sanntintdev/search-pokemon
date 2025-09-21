'use client'

import React, {useEffect, useMemo, useState} from 'react';
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import PokemonGridCard from "@/components/PokemonGridCard";
import {useQuery} from "@apollo/client/react";
import {GET_POKEMONS} from "@/lib/apollo/quries";
import {Pokemon, PokemonsQueryData, PokemonsQueryVariables} from "@/types/pokemons";
import {generatePageNumbers} from "@/lib/utils";

interface PokemonGridProps {
    limit?: number;
    searchFilter?: string;
    itemsPerPage?: number;
}

const PokemonGrid = ({ limit = 150, searchFilter = '', itemsPerPage = 20}: PokemonGridProps) => {
    const [currPage, setCurrPage] = useState(1);

    const { data, loading, error } = useQuery<PokemonsQueryData, PokemonsQueryVariables>(GET_POKEMONS, {
        variables: { first: limit},
        errorPolicy: 'all',
    })

    const filteredPokemons = useMemo(() => {
        if (!data?.pokemons) return [];

        if (!searchFilter.trim()) return data.pokemons;

        return data?.pokemons.filter((pokemon: Pokemon) =>
            pokemon.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
            pokemon.types.some(type => type.toLowerCase().includes(searchFilter.toLowerCase())) ||
            pokemon.number.includes(searchFilter)
        )
    }, [data?.pokemons, searchFilter])

    const totalPages = Math.ceil(filteredPokemons.length / itemsPerPage);
    const startIndex = (currPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currPokemons = filteredPokemons.slice(startIndex, endIndex);

    useEffect(() => {
        setCurrPage(1);
    }, [searchFilter]);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 "></div>
            </div>
        )
    }

    if (error || !data?.pokemons) {
        return (
            <div className="text-center py-12">
                <div className="text-red-500 text-xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Unable to load Pokémon</h3>
                <p className="text-gray-600">Please try again later.</p>
            </div>
        );
    }

    return (
        <main className="space-y-6">

            <section className="flex justify-between items-center text-sm text-gray-600">
                <span>
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredPokemons.length)} of {filteredPokemons.length} Pokémon
                    {searchFilter && (
                        <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                            Filtered by: &quot;{searchFilter}&quot;
                        </span>
                    )}
                </span>
                <span>Page {currPage} of {totalPages}</span>
            </section>


            <section className="grid gird-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {
                    currPokemons.map((pokemon: Pokemon) => (
                        <PokemonGridCard key={pokemon.id} pokemon={pokemon}/>
                    ))
                }
            </section>

            {
                totalPages > 1 && (
                    <section className="mt-8">
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            if (currPage > 1) setCurrPage(currPage - 1);
                                                        }}
                                                        className={currPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>

                                {generatePageNumbers(totalPages, currPage).map((pageNum) => (
                                    <PaginationItem key={pageNum}>
                                        <PaginationLink
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setCurrPage(pageNum);
                                            }}
                                            isActive={currPage === pageNum}
                                            className="cursor-pointer"
                                        >
                                            {pageNum}
                                        </PaginationLink>
                                    </PaginationItem>
                                ))}

                                <PaginationItem>
                                    <PaginationNext
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            if (currPage < totalPages) setCurrPage(currPage + 1);
                                        }}
                                        className={currPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </section>
                )
            }
        </main>
    );
};

export default PokemonGrid;