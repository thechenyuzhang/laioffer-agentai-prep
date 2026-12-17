# Agent AI · Compare a PDF answer with an agent's follow-up

What did a document say, and what extra information would change the
answer today? This teaching app puts two responses beside the same
question. The first comes from document retrieval. A second agent can
reuse that response and optionally request a web search over the Model
Context Protocol (MCP).

Try comparing “How does the author define an experiment?” with “Has the
author revised that definition since publication?” The second question
may require outside evidence. The presence of an agent response alone
does not establish that a search occurred.

## Follow a question through the code

1. [The uploader](src/components/PdfUploader.js) sends one PDF as `file` to
   `POST /upload`. The React client retains the returned `X-Document-Id`
   in memory and passes it to `GET /chat?question=...`. Until a document
   is selected, the server uses `server/uploads/hbs-lean-startup.pdf`.
2. [The retrieval step](server/chat.js) splits text into 500-character
   chunks without overlap, embeds them and builds a temporary vector
   store for each question.
3. [The agent](server/chat-with-mcp.js) has access to `document_answer`
   and `search_web`. The latter starts a [local MCP server](server/mcp-server.js)
   over stdio on demand. The UI displays `ragAnswer` and `mcpAnswer`.

## First check without external services

Use Node.js 20+ from the repository root.

```sh
node --test server/documents.test.js
```

The test uses synthetic bytes to check that two uploads select different
files and an unknown ID cannot select one. It does not parse a PDF or
invoke a model.

## Run the teaching demo

The React client and Express server have separate package manifests.

```sh
npm ci
npm --prefix server install
npm run dev
```

By default the client runs on port 3000 and the API on 5001. If changing
the API port, set `REACT_APP_DOMAIN` in the client to the matching base
URL. Configure `OPENAI_API_KEY` and, for search, `SERPAPI_KEY` only in
the server environment. Provider calls can incur charges. Asking a
question can send document text and search terms to external services.

Uploads are limited to 10 MiB and checked for a PDF header. Restarting
the server invalidates the ID map. Uploaded files remain on disk in
`server/uploads/`. Keep this unauthenticated demo private, use only
documents cleared for sharing and remove your test uploads afterwards.
The file ID selects a document and does not authenticate its owner.
