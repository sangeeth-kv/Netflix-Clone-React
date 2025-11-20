import axios from "axios";
import { API_KEY, BASE_URL } from "../constants/constants";

const instance= axios.create({
    baseURL:BASE_URL,
    params: {
    api_key: API_KEY,   // will be added automatically in every request
    },
})

export default instance