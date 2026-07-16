import { expect, test } from '@playwright/test';

import { ForecastData } from '../data/forecast.data';
import { ForecastEndpoint } from '../endpoints/forecast.endpoint';
import { ForecastResponse } from '../models/forecast.model';
import { ApiService } from '../services/api.service';
import { Validator } from '../utils/validator';

test.describe('Forecast API', () => {

    let api: ApiService;

    test.beforeEach(async ({ request }) => {

        api = new ApiService(request);

    });

    test('@smoke Get forecast successfully', async () => {

        // Arrange
        const endpoint = ForecastEndpoint.GET_FORECAST;
        const query = ForecastData.VALID_CITY;

        // Act
        const { response, body } = await api.get<ForecastResponse>(
            endpoint,
            query
        );

        // Assert
        expect(response.status()).toBe(200);

        Validator.required(body.cod);
        Validator.required(body.message);
        Validator.required(body.cnt);

        Validator.required(body.city);

        Validator.requiredFields(body.city, [
            'id',
            'name',
            'country',
            'population',
            'timezone',
            'sunrise',
            'sunset'
        ]);

        Validator.required(body.city.coord);

        Validator.requiredFields(body.city.coord, [
            'lat',
            'lon'
        ]);

        expect(body.city.name).toBe('London');

        expect(body.list.length).toBeGreaterThan(0);

    });

});