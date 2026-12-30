# Profound

This library provides convenient access to the Profound REST API from TypeScript or JavaScript.

The REST API documentation can be found on [docs.tryprofound.com](https://docs.tryprofound.com). The full API of this library can be found in [api.md](./api.md).

<br />

## Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Reference](./api.md)
- [Streaming](#streaming)
- [Authentication](#authentication)
- [Errors](#errors)
- [Client Options](#client-options)
- [Request Options](#request-options)
- [Retries and Timeouts](#retries-and-timeouts)
- [Raw responses](#raw-responses)
- [Undocumented requests](#undocumented-requests)
- [Helpers](#helpers)
- [Logging](#logging)
- [Requirements](#requirements)

<br />

## Installation

```sh
npm install @profoundai/client
```

<br />

## Usage

```ts
import Profound from '@profoundai/client';

const client = new Profound({
  apiKey: process.env['PROFOUND_API_KEY'], // defaults to the PROFOUND_API_KEY env var
  environment: 'production',
});

const category = await client.organizations.categories.list();

console.log(category);
```

The examples in the following sections assume a `client` configured as shown above.

See the [API reference](./api.md) for every available operation.

<br />

## Streaming

Streaming endpoints return an async iterator that yields results as the server emits them.

```ts
const stream = await client.prompts.streamAnswersV2({
  category_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  start_date: '',
  end_date: '',
});

for await (const event of stream) {
  console.log(event);
}
```

<br />

## Authentication

Pass credentials to the generated client constructor. Environment variables are read automatically when supported by the target runtime.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `accessToken` | `string \| AuthTokenProvider \| null` | - | Credential for the BearerAuth scheme. Defaults to PROFOUND_ACCESS_TOKEN. |
| `apiKey` | `string \| AuthTokenProvider \| null` | - | Credential for the APIKeyHeader scheme. Defaults to PROFOUND_API_KEY. |

Declared schemes:

- `APIKeyHeader` API key in header `X-API-Key`
- `BearerAuth` bearer token

<br />

## Errors

Non-success responses throw generated API errors. Error objects expose status, headers, response body, and request metadata where the target runtime supports it.

```ts
import { APIError } from '@profoundai/client';

try {
  const category = await client.organizations.categories.list();
} catch (err) {
  if (err instanceof APIError) {
    console.log(err.status, err.name, err.headers);
  }
  throw err;
}
```

Documented error statuses: `400`, `403`, `404`, `410`, `422`, `503`.

<br />

## Client Options

Configure the generated client by setting any of these options when you create it.

```ts
import Profound from '@profoundai/client';

const client = new Profound({
  timeout: 60000,
  maxRetries: 2,
  logLevel: 'debug',
});
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `accessToken` | `string \| AuthTokenProvider \| null` | `process.env["PROFOUND_ACCESS_TOKEN"]` | Credential for the BearerAuth scheme. |
| `apiKey` | `string \| AuthTokenProvider \| null` | `process.env["PROFOUND_API_KEY"]` | Credential for the APIKeyHeader scheme. |
| `environment` | `Environment` | - | Select one of the configured API environments. |
| `baseURL` | `string \| null` | `process.env["PROFOUND_BASE_URL"]` | Override the default API base URL. Pass `null` when selecting a configured environment. |
| `timeout` | `number` | `60000` | Maximum time in milliseconds to wait for a response before aborting a request. |
| `maxRetries` | `number` | `2` | Number of retries for temporary failures. |
| `defaultHeaders` | `HeadersInit` | - | Headers sent with every request. |
| `defaultQuery` | `Record<string, string \| undefined>` | - | Query parameters sent with every request. |
| `fetchOptions` | `RequestInit` | - | Additional fetch options sent with every request. |
| `fetch` | `Fetch` | - | Custom fetch implementation. |
| `logLevel` | `"off" \| "error" \| "warn" \| "info" \| "debug"` | `process.env["PROFOUND_LOG"] ?? "warn"` | Controls request and retry debug logging. `"off"` turns logging off. |
| `logger` | `Logger` | `console` | Custom logger implementation. |

<br />

## Request Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `headers` | `HeadersInit` | - | Per-request headers. |
| `query` | `Record<string, unknown>` | - | Per-request query parameters. |
| `body` | `unknown` | - | Override the generated request body. |
| `timeout` | `number` | - | Per-request timeout in milliseconds. |
| `maxRetries` | `number` | - | Per-request retry count. |
| `signal` | `AbortSignal` | - | Abort an in-flight request. |
| `fetchOptions` | `RequestInit` | - | Per-request fetch options. |
| `idempotencyKey` | `string` | - | Idempotency key for retry-safe operations. Applies to this request and its retries. |

<br />

## Retries and Timeouts

Generated clients support request timeouts and retry temporary failures such as network errors, 408, 409, 429, and 5xx responses. Retry delays honor `Retry-After` headers when present. Tune the retry and timeout client options shown above, or override them per request.

<br />

## Raw responses

Chain `.withResponse()` onto a call to get the parsed value together with the fetch `Response` it came from:

```ts
const { data: category, response: httpResponse } = await client.organizations.categories
  .list()
  .withResponse();
console.log(httpResponse.status, httpResponse.headers);
```

`.asResponse()` returns the `Response` without reading its body, so you can read it yourself, for example as a stream. The request timeout stops applying once it resolves, so a slow body is read at your own pace.

<br />

## Undocumented requests

For an endpoint the SDK has no method for, call the client’s `get`, `post`, `put`, `patch` or `delete` with a path relative to the base URL and a request options object (`body`, `query`, `headers` and the rest). These calls go through the client’s authentication, retries and timeouts:

```ts
const result = await client.post<{ id: string }>('/undocumented/endpoint', {
  body: { name: 'value' },
  query: { dry_run: true },
});
```

The type argument names what the response body is parsed as; the SDK does not check it.

<br />

## Helpers

- Every operation returns an `APIPromise`, so you can `await` it directly or chain `.withResponse()`.

<br />

## Logging

- Set `logLevel: "debug"` to log request URLs, options, response status, response headers, and retry attempts.
- Pass a custom `logger` to route logs into your own observability pipeline.
- Set `logLevel: "off"` to turn logging off, whatever `PROFOUND_LOG` says. Without `logLevel`, the client reads that environment variable, then defaults to `"warn"`.

<br />

## Requirements

- Node.js 20+, a modern browser, or any runtime with `fetch` support
- TypeScript 5.8+ for type checking, with `moduleResolution` set to `node16` or `nodenext` (from CommonJS or ES modules) or `bundler`

Powered by Scalar.
