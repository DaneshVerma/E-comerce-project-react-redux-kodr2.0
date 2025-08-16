import { useQuery } from "@tanstack/react-query";
import { fetchAllProducts, fetchSingleProduct,  } from "../apis/productApis/ProductApis";

export const fetechAllProductsQuerry = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchAllProducts,
    staleTime: 1000 * 60,
  });
};

export const fetchSingleProductQuerry = (id) => {
    
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchSingleProduct(id),
  });
};