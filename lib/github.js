import 'dotenv/config'
import { Octokit } from "@octokit/rest"

export const octokit = new Octokit({
    auth: process.env.GITHUB_PAT,
    useragent: 'pullrequest-review-bot'
})