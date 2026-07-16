export class Logger {

    static request(
        method: string,
        url: string,
        data?: unknown
    ): void {

        console.log('\n================ REQUEST ================');
        console.log(`Method : ${method}`);
        console.log(`URL    : ${url}`);

        if (data !== undefined) {
            console.log('Payload:');
            console.log(JSON.stringify(data, null, 2));
        }

    }

    static response(
        status: number,
        body: unknown
    ): void {

        console.log('\n================ RESPONSE ================');
        console.log(`Status : ${status}`);
        console.log(JSON.stringify(body, null, 2));

    }

}