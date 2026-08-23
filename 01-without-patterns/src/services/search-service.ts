import { SearchProvider } from "../interfaces/search-provider";

export class SearchService{
    constructor( private provider:SearchProvider){
        this.provider = provider
    }
    async search(hotelName:string){
        return  this.provider.search(hotelName);
    }
}

// I don't care who the search service provider is; all I need is approval of the SearchProvider interface.