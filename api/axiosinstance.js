import axios from "axios";
const instance = axios.create({
  baseURL: "https://blog.vitasenseai.com/api/",
});
export default instance;
