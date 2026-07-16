import { APIRequestContext } from '@playwright/test';

import { Logger } from './logger';

export class ApiHelper {

    static async get(
        request: APIRequestContext,
        url: string,
        headers: Record<string, string>,
        params?: object
    ) {

        Logger.request('GET', url, params);

        const response = await request.get(url, {
            headers,
            params
        });

        const body = await response.json();

        Logger.response(response.status(), body);

        return {

            response,

            body

        };

    }

    static async post(
        request: APIRequestContext,
        url: string,
        headers: Record<string, string>,
        payload?: object
    ) {

        Logger.request('POST', url, payload);

        const response = await request.post(url, {
            headers,
            data: payload
        });

        const body = await response.json();

        Logger.response(response.status(), body);

        return {

            response,

            body

        };

    }

    static async put(
        request: APIRequestContext,
        url: string,
        headers: Record<string, string>,
        payload?: object
    ) {

        Logger.request('PUT', url, payload);

        const response = await request.put(url, {
            headers,
            data: payload
        });

        const body = await response.json();

        Logger.response(response.status(), body);

        return {

            response,

            body

        };

    }

    static async patch(
        request: APIRequestContext,
        url: string,
        headers: Record<string, string>,
        payload?: object
    ) {

        Logger.request('PATCH', url, payload);

        const response = await request.patch(url, {
            headers,
            data: payload
        });

        const body = await response.json();

        Logger.response(response.status(), body);

        return {

            response,

            body

        };

    }

    static async delete(
        request: APIRequestContext,
        url: string,
        headers: Record<string, string>
    ) {

        Logger.request('DELETE', url);

        const response = await request.delete(url, {
            headers
        });

        const body = await response.json();

        Logger.response(response.status(), body);

        return {

            response,

            body

        };

    }

}