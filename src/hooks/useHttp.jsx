import {useState} from "react";

export default function useHttp(httpRequestFn, initialData) {
    const [responseData, setResponseData] = useState(initialData);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    async function sendAndHandleHttpRequest(config) {
        setIsLoading(true);
        try {
            const responseBody = await httpRequestFn(config);
            setResponseData(responseBody);
        } catch (error) {
            setError(error.message || 'Generic error occurred during HTTP request');
        }
        setIsLoading(false);
    }

    return {
        sendRequest: sendAndHandleHttpRequest,
        responseData,
        isLoading,
        error,
    }
}