import { APIRequestContext } from '@playwright/test';

import { ApiConfig } from '../config/api.config';
import { Headers } from '../config/headers';
import { ApiHelper } from '../utils/api.helper';

export class ApiService {

    constructor(
        private readonly request: APIRequestContext
    ) {}

    async get(
        endpoint: string,
        params?: object,
        headers: Record<string, string> = Headers.DEFAULT
    ) {

        return ApiHelper.get(
            this.request,
            `${ApiConfig.BASE_URL}${endpoint}`,
            headers,
            params
        );

    }

    async post(
        endpoint: string,
        payload?: object,
        headers: Record<string, string> = Headers.DEFAULT
    ) {

        return ApiHelper.post(
            this.request,
            `${ApiConfig.BASE_URL}${endpoint}`,
            headers,
            payload
        );

    }

    async put(
        endpoint: string,
        payload?: object,
        headers: Record<string, string> = Headers.DEFAULT
    ) {

        return ApiHelper.put(
            this.request,
            `${ApiConfig.BASE_URL}${endpoint}`,
            headers,
            payload
        );

    }

    async patch(
        endpoint: string,
        payload?: object,
        headers: Record<string, string> = Headers.DEFAULT
    ) {

        return ApiHelper.patch(
            this.request,
            `${ApiConfig.BASE_URL}${endpoint}`,
            headers,
            payload
        );

    }

    async delete(
        endpoint: string,
        headers: Record<string, string> = Headers.DEFAULT
    ) {

        return ApiHelper.delete(
            this.request,
            `${ApiConfig.BASE_URL}${endpoint}`,
            headers
        );

    }

}