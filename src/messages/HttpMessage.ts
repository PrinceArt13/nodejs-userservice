export class HttpMessage {
    message: string;
    statusCode: number;
    result: boolean;

    constructor(message: string, statusCode: number = 200, result = true) {
        this.message = message;
        this.statusCode = statusCode;
        this.result = result;
    }
}