import axios from "axios";

export const ReserveTableApi = async (token, data) => {
    try {
        const res = await axios.request({
            url: "https://dali-khinkali.ru/api/send_reservetable/",
            data: JSON.stringify(data),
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
            message: error.message,
        };
    }
};