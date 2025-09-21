export interface Weight {
    minimum: string;
    maximum: string;
}

export interface Height {
    minimum: string;
    maximum: string;
}

export interface Attack {
    name: string;
    type: string;
    damage: number;
}

export interface Attacks {
    fast: Attack[];
    special: Attack[];
}

export interface Pokemon {
    id: string;
    number: string;
    name: string;
    weight: Weight;
    height: Height;
    classification: string;
    types: string[];
    resistant: string[];
    weaknesses: string[];
    fleeRate: number;
    maxCP: number;
    maxHP: number;
    image: string;
    attacks?: Attacks;
    evolutions?: Pokemon[];
}

export interface PokemonQueryVariables {
    id?: string;
    name?: string;
}

export interface PokemonQueryData {
    pokemon: Pokemon;
}

export interface PokemonsQueryData {
    pokemons: Pokemon[];
}

export interface PokemonsQueryVariables {
    first: number;
}