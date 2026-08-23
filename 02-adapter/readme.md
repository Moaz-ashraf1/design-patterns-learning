# Step 2 — Adapter Pattern

## Problem

In the previous step, our application worked with `BookingProvider`.

`BookingProvider` implements our expected `SearchProvider` interface:

```ts
interface SearchProvider {
  search(hotelName: string): Promise<Hotel[]>;
}
```

So the SearchService could use it directly.

## New Requirement

We now want to integrate another hotel provider: Amadeus.

However, AmadeusProvider has a different interface

```ts
class AmadeusProvider {
  findHotels(location: string) {
    // ...
  }
}
```

Our application expects:

```ts
search(hotelName);
```

while Amadeus provides:

```ts
findHotels(location);
```

The response structure is also different.
Our application expects:

```ts
{
  (id, name, price);
}
```

while Amadeus returns:

```ts
{
  (hotelId, hotelName, amount, currency);
}
```

Therefore, we cannot pass AmadeusProvider directly to SearchService.

## Solution — Adapter Pattern

We introduced AmadeusAdapter.
The adapter implements our application's expected interface:

```ts
SearchProvider;
```

and internally communicates with:

```ts
AmadeusProvider;
```

The adapter translates both:

Requests
Responses

## Request Flow

```ts
SearchService
      |
      | search("Hilton")
      v
AmadeusAdapter
      |
      | findHotels("Hilton")
      v
AmadeusProvider
```

## Response Flow

```ts
AmadeusProvider
      |
      | Amadeus response
      v
AmadeusAdapter
      |
      | Converted response
      v
SearchService
```

## Why Adapter?

The Adapter Pattern allows an existing class or third-party service with an incompatible interface to work with our application's expected interface without modifying the original class.

## In this example:

```ts
AmadeusProvider
      ↓
AmadeusAdapter
      ↓
SearchProvider
      ↓
SearchService
```

The SearchService does not need to know anything about the Amadeus API.
