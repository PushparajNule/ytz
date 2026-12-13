import Typesense from "typesense";
import conf from "../conf/conf.js";

const typesense = new Typesense.Client({
    nodes : [
        {
            host : conf.TYPESENSE_HOST,
            port : conf.TYPESENSE_PORT,
            protocol : conf.TYPESENSE_PROTOCOL
        }
    ],

    apiKey : conf.TYPESENSE_API_KEY,
    connectionTimeoutSeconds : 5
});

export default typesense;