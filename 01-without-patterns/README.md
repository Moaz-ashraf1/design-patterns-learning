# Step 1 — Before Adding a New Provider

## Current Situation

We have a hotel search system that uses a `SearchService`.

The `SearchService` depends on a `SearchProvider` interface:

```ts
interface SearchProvider {
  search(hotelName: string): Promise<Hotel[]>;
}
```

Our current provider is BookingProvider, and it implements the interface correctly.

Therefore, everything works as expected.

## Current Flow

SearchService
↓
SearchProvider
↓
BookingProvider
↓
Booking API

```ts
const provider = new BookingProvider();

const searchService = new SearchService(provider);

const hotels = await searchService.search("Hilton");
```

The system works because BookingProvider follows the interface expected by SearchService.

## Current Problem

The business now wants to add another hotel provider: Amadeus.
However, the Amadeus provider has a different interface and a different response structure.

Our application expects:

```ts
search(hotelName);
```

But Amadeus provides:

```ts
findHotels(location);
```

The response structure is also different.
Therefore, we cannot directly pass AmadeusProvider to SearchService.

This will be the problem we solve in the next step.

## Next Step

We will introduce the Adapter Pattern to make the incompatible Amadeus provider work with our existing SearchProvider interface.
