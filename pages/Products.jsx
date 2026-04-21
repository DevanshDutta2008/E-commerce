import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import ProductSort from '../components/products/ProductSort';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { CATEGORY_TABS } from '../utils/constants';

const Products = () => {
  const [searchParams] = useSearchParams();
  const { products, categories, loading, error, filters, sortBy, updateFilters, setSortBy } = useProducts();
  const [searchInput, setSearchInput] = useState(filters.search);
  const [activeTab, setActiveTab] = useState(filters.category);
  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      setSearchInput(searchQuery);
      updateFilters({ search: searchQuery });
    }
  }, [searchParams, updateFilters]);

  useEffect(() => {
    updateFilters({ search: debouncedSearch });
  }, [debouncedSearch, updateFilters]);

  useEffect(() => {
    updateFilters({ category: activeTab });
  }, [activeTab, updateFilters]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Our Products</h1>
        <p style={{ color: '#666' }}>Discover our amazing collection</p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '0.5rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        {CATEGORY_TABS.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: activeTab === tab.value ? '#007bff' : '#f8f9fa',
              color: activeTab === tab.value ? '#fff' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: '2rem',
        flexWrap: 'wrap'
      }}>
        <aside style={{ flex: '0 0 250px' }}>
          <ProductFilters
            categories={categories}
            currentFilters={filters}
            onFilterChange={updateFilters}
          />
        </aside>

        <main style={{ flex: 1 }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>
            <ProductSort currentSort={sortBy} onSortChange={setSortBy} />
          </div>

          <div style={{ marginBottom: '1rem', color: '#666' }}>
            Showing {products.length} products
          </div>

          <ProductGrid products={products} />
        </main>
      </div>
    </div>
  );
};

export default Products;