import axios from "axios";
import SERVER_URL from "./serverUrl";

const getToken = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const commonAPI = async (method, url, body, headers = {}) => {
  try {
    const response = await axios({
      method,
      url: `${SERVER_URL}${url}`,
      data: body,
      headers: {
        "Content-Type": "application/json",
        ...getToken(),
        ...headers,
      },
    });

    return response.data;
  } catch (err) {
    console.error("API Error:", err.response?.data || err.message);
    throw err;
  }
};

export default commonAPI;
