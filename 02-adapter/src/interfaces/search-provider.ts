import { Hotel } from "../models/hotel";

export interface SearchProvider {
  search(hotelName: string): Promise<Hotel[]>;
}