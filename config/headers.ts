export const Headers = {

    DEFAULT: {

        'x-rapidapi-key': process.env.RAPID_API_KEY ?? '',

        'x-rapidapi-host': 'community-open-weather-map.p.rapidapi.com',

        Accept: 'application/json',

        'Content-Type': 'application/json'

    }

} as const;