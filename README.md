# Acme Invest Frontend

Sample investor-reflection web app built with React 18, TypeScript and Vite.
"Acme Invest" is a placeholder name; logos and legal pages are placeholders.

## Setup

```bash
npm ci
cp .env.example .env   # point it at your own backend
npm run dev            # http://localhost:5173
npm run build          # type-check and production build
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_BACKEND_URL` | Base URL of the backend (REST and `/graphql`) |
| `VITE_BACKEND_REST_ENDPOINT` | REST endpoint used by some pages |
| `VITE_TENANT_ID` | Tenant identifier sent with reflection requests |
| `VITE_BYCRYPT_SECRET_KEY` | Key used by `src/utils/encryptionDecryptionService.ts` |

All `VITE_*` values are bundled into the browser build, so none of them are secret.

## License

Released under [CC0 1.0 Universal](LICENSE). To the extent possible under law,
Deepak Dadlani has waived all copyright and related or neighboring rights to this work.
Third-party packages listed in `package.json` keep their own licenses.
