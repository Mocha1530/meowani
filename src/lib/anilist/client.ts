import type { DocumentNode } from "graphql";
import { GraphQLClient } from "graphql-request";

/** Override to point at a mock or a caching proxy. */
const ENDPOINT = process.env.ANILIST_API_URL ?? "https://graphql.anilist.co";

const client = new GraphQLClient(ENDPOINT, {
  headers: { Accept: "application/json" },
});

/** Send a GraphQL request to AniList and return the response `data`. */
export function anilistRequest<T>(
  document: string | DocumentNode,
  variables?: object,
): Promise<T> {
  return client.request<T>({
    document,
    variables: variables as Record<string, unknown> | undefined,
  });
}
