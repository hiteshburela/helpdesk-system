import axios from "axios";
 
const API = axios.create({
  baseURL: "http://<EC2-PUBLIC-IP>:5000"
});
 
export default API;
