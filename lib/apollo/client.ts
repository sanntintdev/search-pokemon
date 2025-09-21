import {ApolloClient, HttpLink, InMemoryCache} from "@apollo/client";

const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_POKEMON_API_LINK,
})

export const apolloClient = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache({
        typePolicies: {
            Pokemon: {
                keyFields: ['id'],
                fields: {
                    evolutions: {
                        merge(existing, incoming) {
                            return incoming;
                        }
                    },
                    attacks: {
                        merge(existing, incoming) {
                            return incoming;
                        }
                    }
                }
            },
        },
    }),
    defaultOptions: {
        watchQuery: {
            fetchPolicy: 'cache-and-network',
            errorPolicy: 'all',
            notifyOnNetworkStatusChange: true,
        },
        query: {
            fetchPolicy: 'cache-first',
            errorPolicy: 'all',
        },
    },
})