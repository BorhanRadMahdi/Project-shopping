import { ApiResponse } from "../types/api-response.interface";

export class Responseutiles {
    static success<T>(data: T): ApiResponse<T> {
        return {
            success: true,
            data,
        };
    }

    static error(message: string, code?: string): ApiResponse {
        return {
            success: false,
            error:{message, code},
        };
    }
}   