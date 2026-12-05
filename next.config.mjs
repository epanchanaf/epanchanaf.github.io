const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const basePath = process.env.GITHUB_ACTIONS && repo && !repo.endsWith('.github.io') ? `/${repo}` : '';
export default { output: 'export', basePath, images: { unoptimized: true } };
