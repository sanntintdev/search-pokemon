import {ApolloClient, HttpLink, InMemoryCache} from "@apollo/client";

const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_POKEMON_API_LINK,
})

export const apolloClient = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache()
})