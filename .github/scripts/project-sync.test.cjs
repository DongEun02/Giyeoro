const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

// Execute the exact inline workflow script against an isolated GraphQL boundary.
const yaml = readFileSync('.github/workflows/project-sync.yml', 'utf8');
const script = yaml.split('          script: |\n')[1]
  .split('\n').map(line => line.replace(/^ {12}/, '')).join('\n');
const run = new (Object.getPrototypeOf(async function () {}).constructor)(
  'github', 'context', 'core', script
);

function fixture({ pr = false, state = 'OPEN', draft = false, options = ['Todo', 'In Progress', 'Done'] } = {}) {
  const writes = [];
  const content = { node_id: 'content-id' };
  const context = { payload: pr ? { pull_request: content } : { issue: content } };
  const github = { graphql: async (query, args) => {
    if (query.includes('user(login:')) return { user: { projectV2: {
      id: 'project-id', field: { id: 'status-id', options: options.map(name => ({ id: name, name })) }
    } } };
    if (query.includes('node(id:')) return { node: { state, isDraft: draft } };
    writes.push(args);
    if (query.includes('addProjectV2ItemById')) return { addProjectV2ItemById: { item: { id: 'item-id' } } };
    return {};
  } };
  return { writes, execute: () => run(github, context, { info() {} }) };
}

for (const [name, values, expected] of [
  ['open issue', {}, 'Todo'],
  ['draft PR', { pr: true, draft: true }, 'Todo'],
  ['ready PR', { pr: true }, 'In Progress'],
  ['closed issue', { state: 'CLOSED' }, 'Done'],
  ['merged PR', { pr: true, state: 'MERGED' }, 'Done'],
  ['closed unmerged PR', { pr: true, state: 'CLOSED' }, 'Done']
]) {
  test(name, async () => {
    const f = fixture(values);
    await f.execute();
    assert.equal(f.writes.length, 2);
    assert.equal(f.writes[1].option, expected);
    assert.equal(f.writes[1].item, 'item-id');
  });
}

test('missing status fails before writing', async () => {
  const f = fixture({ options: [] });
  await assert.rejects(f.execute(), /Create the Status option/);
  assert.equal(f.writes.length, 0);
});
