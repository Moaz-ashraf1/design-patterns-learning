import { SearchProvider } from "../interfaces/search-provider";
import { AmadeusProvider } from "../providers/amadeus-provider";
import { Hotel } from "../models/hotel";

export class AmadeusAdapter implements SearchProvider{
    constructor(private amadeusProvider: AmadeusProvider) {}


    async search(hotelName:string):Promise<Hotel[]>{
        const response = await this.amadeusProvider.findHotels(hotelName);
      
        return response.map((hotel) => ({
          id: hotel.hotelId,
          name: hotel.hotelName,
          price: hotel.amount,
        }));
    }
}