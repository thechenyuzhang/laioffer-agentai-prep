# Agent AI · Did the second answer add evidence?

A document assistant and an agent answer the same question. The agent can reuse the document answer or call a web search tool. A longer answer in the second panel can look like corroboration even when both panels rely on the same passage.

## A classroom exercise

Give the class a fictional PDF containing one sentence, “For the May pilot, an active reader opened at least one article per week.” Ask **How does the program define an active reader, and is that still the rule?**

| Step | What I would ask the class to underline |
| --- | --- |
| Read the document answer | The threshold of one article a week and the qualification “for the May pilot.” |
| Read the agent’s answer | Any assertion about the current rule. Which dated source supports it? |
| Compare | If the only evidence is the same PDF, leave the current rule unresolved. |

These are expectations for discussion. The example is synthetic. A second response alone cannot establish that a search occurred.

## From upload to follow-up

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

<details>
<summary>Run the teaching demo and review upload privacy</summary>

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

</details>
