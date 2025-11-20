export interface CountryParticipation {
    id: number;
    year: number;
    city: string;
    medalsCount: number;
    athleteCount: number;
}

export interface Country {
    id: number;
    country: string;
    participations: CountryParticipation[];
}
