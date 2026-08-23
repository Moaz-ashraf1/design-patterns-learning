import { SearchProvider } from "../interfaces/search-provider";

export class SearchService {
  constructor(private provider: SearchProvider) {}

  async search(hotelName: string) {
    return this.provider.search(hotelName);
  }
}