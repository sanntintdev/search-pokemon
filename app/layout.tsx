import type {Metadata} from "next";
import {Outfit} from "next/font/google";
import "./globals.css";
import ApolloProviderWrapper from "@/lib/apollo/providerWrapper";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ['300', '400', "500",'600', '700'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: "Pokè",
    description: "Fast single-page Pokémon lookup. Find stats, types, and sprites instantly.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
        <body
            className={`${outfit.className} antialiased`}
        >
            <ApolloProviderWrapper>
                {children}
            </ApolloProviderWrapper>
        </body>
        </html>
    );
}
