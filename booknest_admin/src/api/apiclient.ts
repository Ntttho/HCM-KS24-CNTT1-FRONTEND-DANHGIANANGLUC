import axios from "axios";

const getProduct = async (productId: string) => {
    try {
        const response = await axios.get(`/api/products/${productId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};
export { getProduct };
