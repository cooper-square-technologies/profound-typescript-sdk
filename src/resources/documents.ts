// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { buildHeaders } from '../internal/headers';
import { path as __scalarPath } from '../internal/utils/path';

export class Documents extends APIResource {
  /**
   * Create a document with markdown content.
   *
   * You choose the document's `id`, and you must be a member of `organization_id`.
   * Repeating a request with the same `id` is safe: it returns the existing document
   * unchanged, also with a `201`, so a `201` does not confirm that a new document was
   * created.
   *
   * New documents are visible only to their creator. To share one, open it in the
   * Profound app with the `url` in the response.
   *
   * @param {DocumentCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocumentCreateResponse>} Successful Response
   *
   * @example
   * ```ts
   * const document = await client.documents.create({
   *   id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   name: 'x',
   *   content_markdown: 'x',
   * });
   * ```
   */
  create(body: DocumentCreateParams, options?: RequestOptions): APIPromise<DocumentCreateResponse> {
    return this._client.post('/v1/documents', { body, ...options });
  }

  /**
   * List the documents you can access in an organization, most recently modified first.
   *
   * To get every document, follow `pagination.next_cursor` until it is `null`. A page
   * can be short or empty while later pages still have documents. A document modified
   * while you are paging can appear twice or, rarely, be skipped. The response does not
   * include a total count.
   *
   * @param {DocumentListParams} query - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocumentListResponse>} Successful Response
   *
   * @example
   * ```ts
   * const document = await client.documents.list({
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   limit: 20,
   * });
   * ```
   */
  list(query: DocumentListParams, options?: RequestOptions): APIPromise<DocumentListResponse> {
    return this._client.get('/v1/documents', { query, ...options });
  }

  /**
   * Read a document's content, tabs, comments, and metadata.
   *
   * You can read any document you can access in the Profound app. By default, the
   * response is a preview with long text cut short. Pass `preview=false` to get the
   * full text and the `version_hash`.
   *
   * @param {string} documentID - ID of the document.
   * @param {DocumentRetrieveParams} query - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocumentRetrieveResponse>} Successful Response
   *
   * @example
   * ```ts
   * const document = await client.documents.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   include_tabs: true,
   *   include_comments: true,
   *   preview: true,
   * });
   * ```
   */
  retrieve(
    documentID: string,
    query: DocumentRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<DocumentRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/documents/${documentID}`, { query, ...options });
  }

  /**
   * Rename a document, change who can see it, or both.
   *
   * Renaming permanently locks the title, and changing visibility can change who has
   * access. Check the `name` and `visibility` field descriptions before you use them.
   *
   * Renaming needs edit access. Only the creator can change visibility. You can update a
   * document created through this API or one you created yourself, but not one that is
   * only shared with you.
   *
   * @param {string} documentID - ID of the document.
   * @param {DocumentUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocumentUpdateResponse>} Successful Response
   *
   * @example
   * ```ts
   * const document = await client.documents.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  update(
    documentID: string,
    body: DocumentUpdateParams,
    options?: RequestOptions,
  ): APIPromise<DocumentUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/documents/${documentID}`, { body, ...options });
  }

  /**
   * Delete a document created through this integration.
   *
   * Deleting is creator-only. A document created in the Profound app can't be deleted
   * here, even by the person who owns it. The delete is soft, but there is no restore
   * through any API, so treat it as final.
   *
   * - `404`: the document is not visible to you. It never existed, was already deleted,
   *   or you don't have access to it. Deleting the same document twice returns a `404`,
   *   not a second 204.
   * - `403`: the document is visible to you, but you can't delete it here. The message
   *   says why.
   *
   * @param {string} documentID - ID of the document.
   * @param {DocumentDeleteParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns Successful Response
   *
   * @example
   * ```ts
   * await client.documents.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  delete(documentID: string, params: DocumentDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { organization_id } = params;
    return this._client.delete(__scalarPath`/v1/documents/${documentID}`, {
      query: { organization_id },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Replace a document's entire body with new markdown.
   *
   * Send the complete text every time. An empty `content_markdown` clears the document.
   *
   * Every call also:
   *
   * - Deletes every tab except the default one, and clears the comments on **all** tabs.
   * - Renames the document to match the first heading in the new content, unless
   *   `skip_title_sync` is `true`.
   *
   * The last write wins. There is no version check, and sending a `working_version_hash`
   * returns a `400`.
   *
   * You can replace a document created through this API or one you created yourself, but
   * not one that is only shared with you.
   *
   * @param {string} documentID - ID of the document.
   * @param {DocumentReplaceContentParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocumentReplaceContentResponse>} Successful Response
   *
   * @example
   * ```ts
   * const document = await client.documents.replaceContent('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   content_markdown: '',
   *   skip_title_sync: false,
   * });
   * ```
   */
  replaceContent(
    documentID: string,
    body: DocumentReplaceContentParams,
    options?: RequestOptions,
  ): APIPromise<DocumentReplaceContentResponse> {
    return this._client.post(__scalarPath`/v1/documents/${documentID}/content`, { body, ...options });
  }
}

export interface DocumentCreateParams {
  /**
   * ID for the new document, chosen by you. Creation is idempotent on this ID: repeating a request with the same ID returns the existing document instead of creating a second one, so a retry after a network error is safe.
   * @format uuid
   */
  id: string;
  /**
   * ID of the organization that will own the document. Required — Profound API keys are user-scoped, so the owning organization must be chosen explicitly. The caller must be a member of this organization.
   * @format uuid
   */
  organization_id: string;
  /**
   * Title for the document. Must be non-empty.
   * @minLength 1
   */
  name: string;
  /**
   * Initial document body as markdown. Must be non-empty. Rendered into the collaborative editor, so the result is real editable content, not a stored blob.
   * @minLength 1
   */
  content_markdown: string;
}

export interface DocumentCreateResponse {
  /**
   * The document's ID.
   * @format uuid
   */
  id: string;
  /**
   * The document's title.
   */
  name: string;
  /**
   * Link to open the document in the Profound app.
   */
  url: string;
  /**
   * General access scope. New documents are `invited_only`.
   */
  visibility: 'invited_only' | 'organization';
  /**
   * When the document was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the document was last modified. Seeding the initial content counts, so a freshly created document is normally modified a moment after it was created.
   * @format date-time
   */
  updated_at: string;
  /**
   * ID of the document's owner.
   * @format uuid
   */
  owner_user_id: string;
  /**
   * Email of the document's owner. `null` when the owning profile has been deleted or could not be resolved.
   */
  owner_email: string | null;
  /**
   * Whether the document's owner is a person (`user`) or an agent (`agent`).
   */
  author_type: 'user' | 'agent';
  /**
   * Which integration created the document, derived server-side from the credential that authenticated the write. `null` for documents created outside any integration. An open-ended value, not a fixed set — known values today include `external-api` and `context-manager`, and more are added as new integrations ship.
   */
  app_delegate: string | null;
  /**
   * Name of the brand category set on the document, if any. Paired with `company_name`; writable only on create.
   */
  category_name: string | null;
  /**
   * Name of the brand/company set on the document, if any. Paired with `category_name`; writable only on create.
   */
  company_name: string | null;
  /**
   * Opaque token that changes whenever the document's content changes. `null` when this call found an existing document with the same id (idempotent create) rather than creating one, or when the token could not be minted. Bare hex, up to 128 characters, with no fixed prefix — treat it as opaque and do not parse it. It detects change; it is not a precondition, and a matching token is not licence to overwrite blindly.
   */
  version_hash: string | null;
}

export interface DocumentListParams {
  /**
   * ID of the organization whose documents to list. You must be a member of it.
   * @format uuid
   */
  organization_id: string;
  /**
   * Maximum number of documents to return. Default is 20, maximum is 50. Ignored when you send `next_cursor`, which keeps the original page size.
   * @maximum 50
   * @exclusiveMinimum 0
   */
  limit?: number;
  /**
   * Token from the previous response's `pagination.next_cursor`. Omit it to get the first page. It keeps the `limit` and `q` of the first request, and expires 1 hour after it was issued. An expired or invalid token returns a `422`.
   */
  next_cursor?: string | null;
  /**
   * Return only documents whose name contains this text, ignoring case. Does not search document content. Ignored when you send `next_cursor`, which keeps the original filter.
   */
  q?: string | null;
  /**
   * `recency` is the only accepted value. Documents are always sorted by most recently modified first.
   */
  sort?: string | null;
}

export interface DocumentListResponse {
  /**
   * Documents on this page.
   */
  data: Array<DocumentListResponse.Data>;
  /**
   * Pagination state for fetching the next page.
   */
  pagination: DocumentListResponse.Pagination;
}

export namespace DocumentListResponse {
  export interface Data {
    /**
     * The document's ID.
     * @format uuid
     */
    id: string;
    /**
     * The document's title.
     */
    name: string;
    /**
     * Link to open the document in the Profound app.
     */
    url: string;
    /**
     * General access scope. New documents are `invited_only`.
     */
    visibility: 'invited_only' | 'organization';
    /**
     * When the document was created.
     * @format date-time
     */
    created_at: string;
    /**
     * When the document was last modified. Seeding the initial content counts, so a freshly created document is normally modified a moment after it was created.
     * @format date-time
     */
    updated_at: string;
    /**
     * ID of the document's owner.
     * @format uuid
     */
    owner_user_id: string;
    /**
     * Email of the document's owner. `null` when the owning profile has been deleted or could not be resolved.
     */
    owner_email: string | null;
    /**
     * Whether the document's owner is a person (`user`) or an agent (`agent`).
     */
    author_type: 'user' | 'agent';
    /**
     * Which integration created the document, derived server-side from the credential that authenticated the write. `null` for documents created outside any integration. An open-ended value, not a fixed set — known values today include `external-api` and `context-manager`, and more are added as new integrations ship.
     */
    app_delegate: string | null;
    /**
     * Name of the brand category set on the document, if any. Paired with `company_name`; writable only on create.
     */
    category_name: string | null;
    /**
     * Name of the brand/company set on the document, if any. Paired with `category_name`; writable only on create.
     */
    company_name: string | null;
  }

  export interface Pagination {
    /**
     * Maximum number of documents on each page. Default is 20, maximum is 50.
     * @maximum 50
     * @exclusiveMinimum 0
     */
    limit?: number;
    /**
     * Token for the next page. `null` on the last page.
     */
    next_cursor?: string | null;
  }
}

export interface DocumentRetrieveParams {
  /**
   * ID of the organization that owns the document. You must be a member of it.
   * @format uuid
   */
  organization_id: string;
  /**
   * Include the document's other tabs. When `false`, `additional_tabs` is omitted from the response.
   * @default true
   */
  include_tabs?: boolean;
  /**
   * Include the document's comments. When `false`, `comments` is omitted from the response.
   * @default true
   */
  include_comments?: boolean;
  /**
   * Cut `content_markdown` and each tab's text to 2,000 bytes, set `content_truncated` if anything was cut, and omit `version_hash`. Pass `false` to get the full text and the hash, for example before you replace the content.
   * @default true
   */
  preview?: boolean;
}

export interface DocumentRetrieveResponse {
  /**
   * The document's ID.
   * @format uuid
   */
  id: string;
  /**
   * The document's title.
   */
  name: string;
  /**
   * Link to open the document in the Profound app.
   */
  url: string;
  /**
   * General access scope. New documents are `invited_only`.
   */
  visibility: 'invited_only' | 'organization';
  /**
   * When the document was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the document was last modified. Seeding the initial content counts, so a freshly created document is normally modified a moment after it was created.
   * @format date-time
   */
  updated_at: string;
  /**
   * ID of the document's owner.
   * @format uuid
   */
  owner_user_id: string;
  /**
   * Email of the document's owner. `null` when the owning profile has been deleted or could not be resolved.
   */
  owner_email: string | null;
  /**
   * Whether the document's owner is a person (`user`) or an agent (`agent`).
   */
  author_type: 'user' | 'agent';
  /**
   * Which integration created the document, derived server-side from the credential that authenticated the write. `null` for documents created outside any integration. An open-ended value, not a fixed set — known values today include `external-api` and `context-manager`, and more are added as new integrations ship.
   */
  app_delegate: string | null;
  /**
   * Name of the brand category set on the document, if any. Paired with `company_name`; writable only on create.
   */
  category_name: string | null;
  /**
   * Name of the brand/company set on the document, if any. Paired with `category_name`; writable only on create.
   */
  company_name: string | null;
  /**
   * The default tab's body as markdown. Empty string for a document with no content — never absent, so you can read it without a presence check.
   */
  content_markdown: string;
  /**
   * Every tab beyond the default one, in document order, each as `{title, content_markdown}`. Upstream allows up to twenty. Omitted from the response entirely when `include_tabs=false`; an empty list is a real answer meaning this document has no other tabs, and the two are never confused. Tabs are readable through this API but not writable: create cannot make one, and replacing this document's content does not preserve them.
   */
  additional_tabs?: Array<DocumentRetrieveResponse.AdditionalTab> | null;
  /**
   * Review comments left on the document, each mapped to `{content, context}` — the comment's text and, if any, the text it was left on. Omitted from the response entirely when `include_comments=false`; an empty list is a real answer meaning this document has no comments. Mapped from upstream's own open, unvalidated shape — commenter identity, reply threads and resolution state are dropped, never relayed. A comment whose shape this mapping cannot read is dropped from the list rather than failing the read, so this list can be shorter than the document's real thread count.
   */
  comments?: Array<DocumentRetrieveResponse.Comment> | null;
  /**
   * Opaque token that changes whenever the document's content changes, sampled before this body was read — so it names this body or an older state, never a newer one. `null` when the collaboration service could not be asked for it; the read itself still succeeded, only the token is missing. Bare hex, up to 128 characters, with no fixed prefix — treat it as opaque and do not parse it. It detects change; it is not a precondition, and a matching token is not licence to overwrite blindly. Omitted entirely — not `null` — on a `preview=true` read: a hash next to a body you have not fully seen invites replacing content you never read. Ask for `preview=false` before you intend to write.
   */
  version_hash?: string | null;
  /**
   * Whether any body in this response was cut short — `content_markdown` or any tab's. `true` only on a `preview=true` read where one of them exceeded the preview length; a short document, or a `preview=false` read, always gets `false` and every body whole. It does not say which one was cut. Preview truncation saves your context, not upstream cost — the full round trip through the collaborative editor happens either way.
   * @default false
   */
  content_truncated?: boolean;
}

export namespace DocumentRetrieveResponse {
  export interface AdditionalTab {
    /**
     * The tab's title as authored. Not unique within a document, and a placeholder when the tab was never titled.
     */
    title: string;
    /**
     * This tab's body as markdown.
     */
    content_markdown: string;
  }

  export interface Comment {
    /**
     * The comment's text.
     */
    content: string;
    /**
     * Text the comment was left on. `null` for a comment on no specific text, never an empty string.
     */
    context?: string | null;
  }
}

export interface DocumentUpdateParams {
  /**
   * ID of the organization that owns the document. Required — Profound API keys are user-scoped, so the owning organization must be named explicitly. The caller must be a member of this organization.
   * @format uuid
   */
  organization_id: string;
  /**
   * New title for the document. Renaming sets a permanent lock: once a document is renamed through this route, its title stops following the first heading of its content, for the rest of the document's life, and no route can undo the lock. Omit to leave the title as it is.
   * @minLength 1
   */
  name?: string | null;
  /**
   * New sharing scope: `invited_only` for only the people invited to the document, or `organization` for everyone in the owning organization. Only the document's creator can change this; omit to leave sharing as it is. Three things worth knowing before you set it: `organization` visibility grants view only — there is no value here that grants the organization edit access. Setting `invited_only` removes the organization's access entirely. And re-asserting `organization` on a document whose organization grant is already `edit` silently downgrades the whole organization to view — upstream replays the access sync whenever this field is sent, and that sync always upserts view, even when the value you sent matches the one already stored.
   */
  visibility?: 'invited_only' | 'organization' | null;
}

export interface DocumentUpdateResponse {
  /**
   * The document's ID.
   * @format uuid
   */
  id: string;
  /**
   * The document's title.
   */
  name: string;
  /**
   * Link to open the document in the Profound app.
   */
  url: string;
  /**
   * General access scope. New documents are `invited_only`.
   */
  visibility: 'invited_only' | 'organization';
  /**
   * When the document was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the document was last modified. Seeding the initial content counts, so a freshly created document is normally modified a moment after it was created.
   * @format date-time
   */
  updated_at: string;
  /**
   * ID of the document's owner.
   * @format uuid
   */
  owner_user_id: string;
  /**
   * Email of the document's owner. `null` when the owning profile has been deleted or could not be resolved.
   */
  owner_email: string | null;
  /**
   * Whether the document's owner is a person (`user`) or an agent (`agent`).
   */
  author_type: 'user' | 'agent';
  /**
   * Which integration created the document, derived server-side from the credential that authenticated the write. `null` for documents created outside any integration. An open-ended value, not a fixed set — known values today include `external-api` and `context-manager`, and more are added as new integrations ship.
   */
  app_delegate: string | null;
  /**
   * Name of the brand category set on the document, if any. Paired with `company_name`; writable only on create.
   */
  category_name: string | null;
  /**
   * Name of the brand/company set on the document, if any. Paired with `category_name`; writable only on create.
   */
  company_name: string | null;
}

export interface DocumentDeleteParams {
  /**
   * ID of the organization that owns the document. You must be a member of it.
   * @format uuid
   */
  organization_id: string;
}

export interface DocumentReplaceContentParams {
  /**
   * ID of the organization that owns the document. Required — Profound API keys are user-scoped, so the owning organization must be chosen explicitly. The caller must be a member of this organization.
   * @format uuid
   */
  organization_id: string;
  /**
   * New markdown body for the document, replacing everything it held before. An empty string is valid and clears the document — nothing else warns you before that happens, so treat sending one as deliberate. Whole-body replace only: send the complete new text, not just the part that changed. Capped at 1,000,000 bytes; the upstream router separately caps the entire request at 2 MiB, so a body near this cap can still be refused in transit rather than by this field.
   */
  content_markdown: string;
  /**
   * Off by default, matching the Profound app: the document's title follows the new content's first heading, so a replace silently renames the document whenever that heading differs from the current title. Set true to keep the current title regardless of what the new content's first heading says.
   * @default false
   */
  skip_title_sync?: boolean;
}

export interface DocumentReplaceContentResponse {
  /**
   * The document's ID.
   * @format uuid
   */
  id: string;
  /**
   * The document's title.
   */
  name: string;
  /**
   * Link to open the document in the Profound app.
   */
  url: string;
  /**
   * General access scope. New documents are `invited_only`.
   */
  visibility: 'invited_only' | 'organization';
  /**
   * When the document was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the document was last modified. Seeding the initial content counts, so a freshly created document is normally modified a moment after it was created.
   * @format date-time
   */
  updated_at: string;
  /**
   * ID of the document's owner.
   * @format uuid
   */
  owner_user_id: string;
  /**
   * Email of the document's owner. `null` when the owning profile has been deleted or could not be resolved.
   */
  owner_email: string | null;
  /**
   * Whether the document's owner is a person (`user`) or an agent (`agent`).
   */
  author_type: 'user' | 'agent';
  /**
   * Which integration created the document, derived server-side from the credential that authenticated the write. `null` for documents created outside any integration. An open-ended value, not a fixed set — known values today include `external-api` and `context-manager`, and more are added as new integrations ship.
   */
  app_delegate: string | null;
  /**
   * Name of the brand category set on the document, if any. Paired with `company_name`; writable only on create.
   */
  category_name: string | null;
  /**
   * Name of the brand/company set on the document, if any. Paired with `category_name`; writable only on create.
   */
  company_name: string | null;
  /**
   * Opaque token that changes whenever the document's collaborative-editing snapshot changes — a digest over that snapshot, not over the markdown. It moves on a comment reply, because a comment changes the snapshot, and it does not move on a rename, because metadata sits outside the snapshot. Bare hex, up to 128 characters, with no fixed prefix — treat it as opaque and do not parse it. `null` when no token could be minted; never omitted. It is a change detector, not a precondition: a caller must not treat a matching token as licence to overwrite blindly, because it names the room at a moment cortex observed and not the moment its own write lands.
   */
  version_hash: string | null;
  /**
   * Character count of the markdown that landed — 0 when this call cleared the document. The only confirmation of how much was written, on the most destructive operation this surface exposes.
   */
  content_chars: number;
}
export declare namespace Documents {
  export {
    type DocumentCreateResponse as DocumentCreateResponse,
    type DocumentListResponse as DocumentListResponse,
    type DocumentRetrieveResponse as DocumentRetrieveResponse,
    type DocumentUpdateResponse as DocumentUpdateResponse,
    type DocumentReplaceContentResponse as DocumentReplaceContentResponse,
    type DocumentCreateParams as DocumentCreateParams,
    type DocumentListParams as DocumentListParams,
    type DocumentRetrieveParams as DocumentRetrieveParams,
    type DocumentUpdateParams as DocumentUpdateParams,
    type DocumentDeleteParams as DocumentDeleteParams,
    type DocumentReplaceContentParams as DocumentReplaceContentParams,
  };
}
