import typesense from "../../utils/Typesense.js";

const searchPosts = async (query, page = 1) => {

    const results = await typesense
        .collections("posts")
        .documents()
        .search({

            q: query,

            query_by: "title,description,username",

            query_by_weights: "4,2,1",

            typo_tokens_threshold: 1,

            num_typos: 2,

            filter_by: "status:=PUBLIC",

            sort_by: "_text_match:desc,views:desc",

            page,

            per_page: 20
        });

    return {
        found: results.found,

        page: results.page,

        totalPages: Math.ceil(
            results.found / 20
        ),

        posts: results.hits.map(hit => hit.document)
    };
};


export default searchPosts;