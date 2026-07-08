Rename the audience window route from `/present/audience` to `/enjoy/the/show`.

## Steps

1. Rename file `src/routes/present.audience.tsx` → `src/routes/enjoy.the.show.tsx`.
2. Update the `createFileRoute("/present/audience")` string inside that file to `createFileRoute("/enjoy/the/show")`.
3. Update the one reference in `src/routes/index.tsx` (line 66) that opens the audience window from `/present/audience` to `/enjoy/the/show`.
4. Let the TanStack Router Vite plugin regenerate `src/routeTree.gen.ts` on next build.

## Notes

- No other files reference the old path (grep confirmed).
- Old URL `/present/audience` will 404 after the change. A redirect stub was not requested.
