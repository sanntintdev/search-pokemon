import PokemonSearch from "@/components/PokemonSearch";

export default function Home() {
    return (
        <main className="min-h-screen">
            <div className="container mx-auto px-4 py-8">

                <section className="text-center mb-8">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Pokè</h1>
                    <p className="text-lg mb-8">Fast single-page Pokémon lookup.</p>
                </section>

                <section className="max-w-lg mx-auto mb-8">
                    <PokemonSearch />
                </section>

            </div>
        </main>
    )
}
