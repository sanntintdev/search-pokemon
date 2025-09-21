# Poke Search

A modern, responsive Pokemon discovery application built with Next.js 15, Apollo Client, and TypeScript. Explore the world of Pokemon with detailed information, search functionality, and beautiful UI components.

## Features

- **Pokemon Search**: Real-time search functionality to find any Pokemon
- **Responsive Design**: Beautiful design with Tailwind CSS and Shadn/UI components
- **Detailed Information**: Comprehensive Pokemon details including:
  - Basic stats and information
  - Attack moves and abilities
  - Evolution chains
  - High-quality images
- **Performance**: Built with Next.js 15
- **Modern UI**: Clean, intuitive interface with smooth animations
- **GraphQL Integration**: Efficient data fetching with Apollo Client

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Data Fetching**: Apollo Client with GraphQL
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Turbopack
- **Linting**: ESLint with Next.js config

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd poke-search
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically

## Project Structure

```
poke-search/
 app/
   layout.tsx          # Root layout
   page.tsx           # Home page
   pokemons/
       [name]/
           page.tsx   # Dynamic Pokemon detail page
 components/
   PokemonSearch.tsx   # Search component
   PokemonGrid.tsx     # Pokemon grid display
   PokemonCard.tsx     # Individual Pokemon card
   PokemonDetail.tsx   # Comprehensive Pokemon view
   PokemonAttacks.tsx  # Pokemon attacks display
   PokemonEvolutions.tsx # Evolution chain display
 types/
   pokemons.ts        # TypeScript type definitions
 package.json
```

## Key Components

- **PokemonSearch**: Real-time search with filtering capabilities
- **PokemonGrid**: Responsive grid layout with pagination
- **PokemonCard**: Individual Pokemon display cards
- **PokemonDetail**: Comprehensive Pokemon information view
- **PokemonAttacks**: Pokemon moves and abilities
- **PokemonEvolutions**: Evolution chain visualization

-----

## **Project Analysis and Future Plans**

I wanted to share some thoughts on how the app was built and what could be improved.

### Data Fetching Strategy

My initial choice was to fetch all Pokémon data from the API at once and do filtering on the page.

**Why?**
The main goal was to make filtering feel instant. Since Pokémon data isn't huge, I decided to trade a small loading time at the start for a super fast, real-time filtering experience.

**What's Next?**
For a bigger project, this isn't the best way to do it. A more scalable approach would be a hybrid model:

* **Server-Side Pagination:** Only fetch a small "page" of data at a time. This keeps the initial load low and reduces network use.
* **Client-Side Filtering:** The real-time filter would still work, but only on the data that's currently loaded on the page.

This would make the app ready for any size of dataset while keeping the good user experience.

### CI/CD and Containerization

Even though Vercel has great built-in CI/CD and I don't have any test files yet, I added my own CI/CD and Docker setup to show what I know.

**Goals:**

* Show how to set up a CI/CD pipeline with GitHub Actions.
* Show how to use Docker to containerize a Next.js app, which is a key skill for production environments.

**How I did it:**

* **Separated Workflows:** I split the pipeline into a `ci.yml` and a `cd.yml` file. The `ci` file handles the build and linting, and only if it passes, it triggers the `cd` file to deploy.
* **Dockerfile:** A multi-stage `Dockerfile` is included to create a lightweight production image. It makes sure the final image is small and more secure.
* **Makefile:** I added a `Makefile` to make common Docker commands simple to run, like `make build` and `make run`.
