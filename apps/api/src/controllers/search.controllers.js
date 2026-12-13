import searchPosts from "../services/search/SearchPosts.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import AsyncHandler from "../utils/AsyncHandler.js";

const search = AsyncHandler(async (req, res) => {
    
    const query = req.query.query;

    if(!query || query.length < 2){
        return res.status(400).json(new ApiResponse(400, null, "Query Too Short"))
    }

    const page = Math.max(1, Number(req.query.page) || 1)

    const results = await searchPosts(query, page)

    res.status(200).json(new ApiResponse(200, results, "Search Results"))
})

export {search}