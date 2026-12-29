/*Event:{
    data:{
            "owner":"AyushSingh2024"
            "repo": "actual-repository-name"
            "pull_number":1
        }
    } */



import {inngest} from "../client.js"
import {octokit} from "../../lib/github.js"

export const githubPullRequestReview = inngest.createFunction(
    { id: 'github-pr-review',
        triggers: [{
            event: 'github/pullrequest.review',
        }]
    },
    
    async ({event , step }) => {
        //1.fetch the pull request
        const {owner, repo, pull_number} = event.data //This is object destructuring in JavaScript. It extracts three properties from the event.data object and stores them in individual variable

        
        const pullRequestInfo = await step.run('fetch-pull-request-information', async() =>{
                try{
                    const pullRequestObject = await octokit.pulls.get({
                        owner, 
                        repo,
                        pull_number
                    })

                    return {
                        id: pullRequestObject.data.id,
                        title: pullRequestObject.data.title,
                        state: pullRequestObject.data.state,
                        number: pullRequestObject.data.number,
                        commits: pullRequestObject.data.commits,
                        comments: pullRequestObject.data.comments,
                        diffURL: pullRequestObject.data.diff_url,
                        url:pullRequestObject.data.url
                    }
                }
                catch(error){
                    return {message: "repo not found"}
                    return null
                }
        })
         if (!pullRequestInfo)
      return { message: 'Pull request not found', skipped: true };

         if (pullRequestInfo.state !== 'open')
      return {
        message: 'Pull request is not open, Skipping the review',
        skipped: true,
        completed: false,
      };

     const changes =  await step.run('fetch-changes', async() => {
       const changesResult = await octokit.paginate(octokit.pulls.listFiles, {
            owner,
            repo,
            pull_number,
            per_page:100
        })
        return changesResult.map(change => ({
            filename: change.filename,
            status: change.status,
            changes: change.changes,
            additions: change.additions,
            deletions: change.deletions,
            previous_filename: change.previous_filename,
            patch:change.patch
        }))
    })

    if(changes.length == 0)
        return {message:"no changes"}
    }
    
)