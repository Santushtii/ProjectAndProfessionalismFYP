import axios from "axios";

export const api = axios.create({
  baseURL: "http://192.168.1.14:5000", 
  //school server: 10.21.5.174 
  // a registered random number: 9812787878
  //home server: http://192.168.1.5:5000

});