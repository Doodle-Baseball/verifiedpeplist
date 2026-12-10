import { describe, expect, it } from 'vitest';
import { buildPageGraph } from '@/lib/structured-data/graph';
import { site } from '@/config/site';

/**
 * The publisher and author tags both resolve to the Organization node, so its
 * name is what a search engine reads as the publisher. It is the published
 * name, which is spaced, not the wordmark.
 */
describe('the Organization node named as publisher', () => {
  it('carries the published name rather than the wordmark', () => {
    const graph = buildPageGraph({
      path: '/',
      title: 'Test',
      description: 'Test description for the graph.',
      heading: 'Test',
    });
    const organization = graph['@graph'].find((node) => node['@type'] === 'Organization');
    expect(organization).toBeDefined();
    expect(organization?.name).toBe('Verified Pep List');
    expect(organization?.name).toBe(site.publisher);
  });
});
