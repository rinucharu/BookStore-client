import axios from "axios";

const commonApi = async (method, url, reqBody,reqHeader) => {
  let configObj = {
    method: method,
    url: url,
    data: reqBody,
    headers:reqHeader
  };

  return await axios(configObj)
    .then((res) => {
     return res;
    })
    .then((err) => {
      return err;
    });
};


export default commonApi