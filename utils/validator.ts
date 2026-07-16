import { expect } from '@playwright/test';

export class Validator {

    static required(value: unknown): void {

        expect(value).toBeDefined();

        expect(value).not.toBeNull();

        if (typeof value === 'string') {

            expect(value.trim()).not.toBe('');

        }

    }

    static requiredFields(
        object: Record<string, unknown>,
        fields: string[]
    ): void {

        fields.forEach(field => {

            this.required(object[field]);

        });

    }

}