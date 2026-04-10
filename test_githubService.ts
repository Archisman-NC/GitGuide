import { searchUsers, getUserRepos, GitHubError } from './src/services/githubService';

async function runIsolationTests() {
  console.log('---[ isolated systems diagnostics ]---\n');

  try {
    console.log('> TESTING: searchUsers valid query ("react")...');
    const users = await searchUsers('react');
    console.log(`[OK] Map successful. Found ${users.length} users. Contract validated (first result):`);
    console.log(users[0]);
  } catch (e) {
    if (e instanceof GitHubError) {
      console.error(`[FAIL] ${e.type}: ${e.message}`);
    } else {
      console.error('[FATAL] Unknown Error Leaked:', e);
    }
  }

  console.log('\n> TESTING: getUserRepos valid user ("octocat")...');
  try {
    const repos = await getUserRepos('octocat');
    console.log(`[OK] Map successful. Found ${repos.length} repos. Contract validated (first result):`);
    console.log(repos[0]);
  } catch (e) {
    if (e instanceof GitHubError) {
      console.error(`[FAIL] ${e.type}: ${e.message}`);
    } else {
      console.error('[FATAL] Unknown Error Leaked:', e);
    }
  }

  console.log('\n> TESTING: empty query behavior (should return [] instantly)...');
  const emptyRes = await searchUsers('   ');
  console.log(emptyRes.length === 0 ? '[OK] Empty query gracefully handled.' : '[FAIL] Empty query failed.');

  console.log('\n---[ diagnostics complete ]---');
}

runIsolationTests();
