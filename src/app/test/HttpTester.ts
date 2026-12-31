import { HttpRequest } from '@angular/common/http';
import {
  HttpTestingController,
  TestRequest,
} from '@angular/common/http/testing';

type RequestFunction<T> = () => Promise<T>;

export interface HttpTestSettings<T> {
  requestFunction: RequestFunction<T>;
  responses: {
    body: Parameters<TestRequest['flush']>[0],
    options?: {
      status: number,
      statusText: string
    }
  }[];
}

interface HttpTestResult<T> {
  response?: () => Promise<T>;
  requests: HttpRequest<unknown>[];
}

export class HttpTester {

  requestPollinterval = 100; // ms

  constructor(
    private httpTestingController: HttpTestingController
  ) { }

  async test<T>({ requestFunction, responses }: HttpTestSettings<T>): Promise<HttpTestResult<T>> {

    // Collect the test results
    const httpTestResults: HttpTestResult<T> = {
      response: undefined,
      requests: []
    };

    let done = false;

    // Start the server listening for requests
    const server = (async () => {
      for (const response of responses) {
        let testRequest: TestRequest | undefined;

        while (!testRequest) {
          let hasMatchedRequest = false;
          [testRequest] = this.httpTestingController.match(() => {
            if (hasMatchedRequest) {
              return false;
            }

            hasMatchedRequest = true;
            return true;
          });

          if (!testRequest) {
            // If the client has thrown an error, then stop waiting for additional requests to arrive.
            if (done) { return; }

            // Otherwise, wait a bit for a new request to arrive.
            await new Promise((resolve) => setTimeout(resolve, this.requestPollinterval));

          }
        }

        httpTestResults.requests.push(testRequest.request);

        testRequest.flush(response.body, response.options);

      }
    })();

    try {
      const data = await requestFunction()
      httpTestResults.response = () => Promise.resolve(data);
    } catch (error) {
      httpTestResults.response = () => Promise.reject(error);
    } finally {
      done = true;
    }

    // Wait for the server to stop.
    await server;

    return httpTestResults;

  };

};
