export class AmadeusProvider {
  async findHotels(location: string) {
    console.log(
      `Searching hotels in ${location} using Amadeus`
    );

    return [
      {
        hotelId: "A1",
        hotelName: "Hilton Cairo",
        amount: 120,
        currency: "USD",
      },
      {
        hotelId: "A2",
        hotelName: "Marriott Cairo",
        amount: 180,
        currency: "USD",
      },
    ];
  }
}