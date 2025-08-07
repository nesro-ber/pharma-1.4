import { useState, useEffect, useMemo } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { Product, FilterState, Pharmacy } from '../lib/types';
import { getProducts } from '../services/apiService';
import { searchMatch } from '../utils/searchUtils';
import ProductCard from './ProductCard';
import { DocumentSnapshot } from 'firebase/firestore';

interface ProductGridProps {
  selectedPharmacy: Pharmacy | null;
  authState: {
    isAuthenticated: boolean;
    pharmacy?: { id: string; name: string } | null;
  };
  filters: FilterState;
  onProductSelect: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  selectedPharmacy,
  authState,
  filters,
  onProductSelect,
  onEditProduct,
  onDeleteProduct
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [lastDoc, setLastDoc] = useState<DocumentSnapshot | undefined>();
  const [initialLoad, setInitialLoad] = useState(true);

  const PAGE_SIZE = 12;

  // Reset and load first page when filters change
  useEffect(() => {
    loadFirstPage();
  }, [selectedPharmacy, authState.isAuthenticated]);

  const loadFirstPage = async () => {
    setLoading(true);
    setProducts([]);
    setLastDoc(undefined);
    setHasMore(true);
    setInitialLoad(true);

    try {
      let pharmacyId: string | undefined;
      
      if (authState.isAuthenticated && !selectedPharmacy) {
        pharmacyId = authState.pharmacy?.id;
      } else if (selectedPharmacy) {
        pharmacyId = selectedPharmacy.id;
      }

      const result = await getProducts(pharmacyId, PAGE_SIZE);
      setProducts(result.products);
      setHasMore(result.hasMore);
      setLastDoc(result.lastDoc);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts([]);
      setHasMore(false);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };

  const loadMoreProducts = async () => {
    if (!hasMore || loadingMore) return;

    setLoadingMore(true);

    try {
      let pharmacyId: string | undefined;
      
      if (authState.isAuthenticated && !selectedPharmacy) {
        pharmacyId = authState.pharmacy?.id;
      } else if (selectedPharmacy) {
        pharmacyId = selectedPharmacy.id;
      }

      const result = await getProducts(pharmacyId, PAGE_SIZE, lastDoc);
      setProducts(prev => [...prev, ...result.products]);
      setHasMore(result.hasMore);
      setLastDoc(result.lastDoc);
    } catch (error) {
      console.error('Error loading more products:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  // Filter products based on search, type, and laboratory filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = filters.searchTerm === '' || searchMatch(
        filters.searchTerm,
        product.name,
        product.description
      );
      
      const matchesType = filters.selectedType === 'Tous' || product.type === filters.selectedType;
      
      const matchesLaboratory = filters.selectedLaboratory === 'Tous' || 
                               product.laboratory === filters.selectedLaboratory;
      
      return matchesSearch && matchesType && matchesLaboratory;
    });
  }, [products, filters]);

  // Function to add a new product to the beginning of the list
  const addNewProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  // Function to update a product in the list
  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(product => 
      product.id === updatedProduct.id ? updatedProduct : product
    ));
  };

  // Function to remove a product from the list
  const removeProduct = (productId: string) => {
    setProducts(prev => prev.filter(product => product.id !== productId));
    onDeleteProduct(productId);
  };

  if (loading && initialLoad) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading products...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => onProductSelect(product)}
            isOwner={authState.isAuthenticated && 
              (authState.pharmacy?.id === product.pharmacyId || !selectedPharmacy)}
            onEdit={authState.isAuthenticated && 
              (authState.pharmacy?.id === product.pharmacyId || !selectedPharmacy) ? 
              () => onEditProduct(product) : undefined}
            onDelete={authState.isAuthenticated && 
              (authState.pharmacy?.id === product.pharmacyId || !selectedPharmacy) ? 
              () => removeProduct(product.id) : undefined}
          />
        ))}
      </div>

      {/* No Products Message */}
      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {filters.searchTerm || filters.selectedType !== 'Tous' 
              ? 'No products found matching your search criteria.' 
              : 'No products available.'}
          </p>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && filteredProducts.length > 0 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMoreProducts}
            disabled={loadingMore}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            {loadingMore ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                Load More Products
              </>
            )}
          </button>
        </div>
      )}

      {/* End of Results Message */}
      {!hasMore && filteredProducts.length > 0 && (
        <div className="text-center mt-8 py-4">
          <p className="text-gray-500">
            You've seen all available products
          </p>
        </div>
      )}
    </div>
  );
};

// Expose functions for parent component to use
export { ProductGrid as default };
export type { ProductGridProps };