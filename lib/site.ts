const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];

export const BASE_PATH =
  process.env.NODE_ENV === "production" && repositoryName
    ? `/${repositoryName}`
    : "";
