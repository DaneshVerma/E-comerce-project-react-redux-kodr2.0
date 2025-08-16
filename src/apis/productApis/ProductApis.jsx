import axiosInstance from "../../config/axiosInstance";

export const fetchAllProducts = async () => {
    const response = await axiosInstance("/products");
    const data = await response.data;
    return data;
};

export const fetchSingleProduct = async (id) => {      
    console.log(id);
      
    const response = await axiosInstance(`/products/${id}`);
    const data = await response.data;
    console.log(data);
    
    return data;
};