'use client'

import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import React, {useEffect, useState} from "react";
import {useSearchParams} from "next/navigation";
import {useRouter} from "next/router";

const PokemonSearch = () => {
    const [searchValue, setSearchValue ] = useState('')
    const searchParams = useSearchParams();

    useEffect(() => {
        const query = searchParams.get('q');
        if (query) {
            setSearchValue(query)
        }
    }, [searchParams]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(searchValue)
    }

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
                placeholder="Enter Pokèmon name..."
                className="text-lg p-4"
                onChange={handleOnChange}
                value={searchValue}
            />

            <Button
                type="submit"
                className="w-full cursor-pointer text-lg py-3"
            >
                Search
            </Button>
        </form>
    );
};

export default PokemonSearch;