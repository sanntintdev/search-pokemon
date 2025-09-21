'use client'

import {ApolloProvider} from "@apollo/client/react";
import {apolloClient} from "@/lib/apollo/client";

const ApolloProviderWrapper = ({children}: {children: React.ReactNode}) => {
    return (
        <ApolloProvider client={apolloClient}>
            { children }
        </ApolloProvider>
    );
};

export default ApolloProviderWrapper;