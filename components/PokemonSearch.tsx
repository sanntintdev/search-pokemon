'use client';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface PokemonSearchProps {
    onFilterChange?: (filter: string) => void;
    showNavigateButton?: boolean;
}

const PokemonSearch: React.FC<PokemonSearchProps> = ({
                                                         onFilterChange,
                                                         showNavigateButton = true
                                                     }) => {
    const router = useRouter();
    const [searchText, setSearchText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchText.trim()) {
            router.push(`/pokemon/${searchText.trim().toLowerCase()}`);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchText(value);
        onFilterChange?.(value);
    };

    return (
        <div className="space-y-6">
            <Input
                placeholder="Enter Pokémon name (e.g., Pikachu, Charizard)"
                className="text-lg p-4"
                value={searchText}
                onChange={handleInputChange}
                autoComplete="off"
            />
            {showNavigateButton && (
                <Button
                    onClick={handleSubmit}
                    className="w-full cursor-pointer text-lg py-3"
                    disabled={!searchText.trim()}
                >
                    Go to Pokémon Details
                </Button>
            )}
        </div>
    );
};

export default PokemonSearch;