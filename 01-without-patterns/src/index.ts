import { BookingProvider } from "./providers/booking-provider";
import { SearchService } from "./services/search-service";


async function main() {
    const provider = new BookingProvider();
    const searchService = new SearchService(provider);

    const hotels = await searchService.search("London");
    console.log(hotels);
}
main()