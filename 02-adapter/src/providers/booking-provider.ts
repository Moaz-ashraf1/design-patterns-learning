import { SearchProvider } from "../interfaces/search-provider";
import { Hotel } from "../models/hotel";

export class BookingProvider implements SearchProvider {
  async search(hotelName: string): Promise<Hotel[]> {
    console.log(`Searching ${hotelName} using Booking`);

    return [
      {
        id: "1",
        name: "Hilton Cairo",
        price: 100,
      },
      {
        id: "2",
        name: "Marriott Cairo",
        price: 150,
      },
    ];
  }
}