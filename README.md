# Kanakkupilla Website

The public-facing website for [Kanakkupilla](https://github.com/Kanakkupilla/App) — featuring product information, feature showcase, and a community-driven roadmap where users can propose and vote on upcoming features.

## Tech Stack

- **.NET 10** / Blazor Server
- Interactive server-side rendering
- EF Core SQLite (for roadmap/voting data)

## Pages

| Page | Description |
|------|-------------|
| **Home** | Landing page — app overview, download links, key features |
| **Features** | Detailed feature showcase with screenshots |
| **Roadmap** | Community voting — propose features, vote on ideas, track progress |
| **Privacy** | Privacy policy |
| **About** | About the project and team |

## Project Structure

```
src/
  Kanakkupilla.Website/
    Components/
      Layout/                      MainLayout, NavMenu, Footer
      Pages/                       Home, Features, Roadmap, Privacy, About
      Shared/                      Reusable components (FeatureCard, VotingCard)
    Services/                      Business logic (roadmap, voting)
    Data/                          Entities, DbContext
    wwwroot/                       Static assets (CSS, images)
```

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)

## Run

```bash
# Run locally
dotnet run --project src/Kanakkupilla.Website

# Build
dotnet build

# Publish for production
dotnet publish -c Release
```

The app runs at `https://localhost:5001` by default.

## Related Repositories

| Repository | Description |
|------------|-------------|
| [App](https://github.com/Kanakkupilla/App) | Cross-platform personal finance app |
| [Server](https://github.com/Kanakkupilla/Server) | Backend services, API gateway, AI features |
| [Tools](https://github.com/Kanakkupilla/Tools) | Desktop utilities and background services |

## License

All rights reserved.
