import axios from "axios";


export const ReserveTableApi = async (token, data) => {
    try {
        const res = await axios.request({
            url: "https://dali-khinkali.ru/api/send-reservetable/", // Updated URL
            data: data, // Directly passing the data object
            headers: {
                Authorization: `Token ${token}`,
                "Content-Type": "application/json",
            },
            method: "POST",
        });
        return res;
    } catch (error) {
        return {
            status: "error",
            message: error.response ? error.response.data : error.message, // Improved error handling
        };
    }
};