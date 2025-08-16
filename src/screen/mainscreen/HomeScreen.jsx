import ProductCard from "../../components/ProductCard";
import { fetechAllProductsQuerry } from "../../hook/ProductHooks";

const HomeScreen = () => {
  let { data, isLoading, error } = fetechAllProductsQuerry();

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6'>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        data?.map((item) => <ProductCard key={item.id} product={item} />)
      )}
    </div>
  );
};

export default HomeScreen;
