// import { AmadeusProvider } from "./providers/amadeus-provider";
// import { SearchService } from "./services/search-service";

// async function main() {
//     const provider = new AmadeusProvider();
//     const searchService = new SearchService(provider); // amadeus not compatible with search provider because it has a different interface

//     const hotels = await searchService.search("London");
//     console.log(hotels);
// }
// main();
import { AmadeusProvider } from "./providers/amadeus-provider";
import { SearchService } from "./services/search-service";
import { AmadeusAdapter } from "./adapters/amadeus-adapter";


async function main() {
    const amadeusProvider = new AmadeusProvider();
    const adapter = new AmadeusAdapter(amadeusProvider);

    const searchService = new SearchService(adapter);

    const hotels = await searchService.search("London");
    console.log(hotels);
}
main();