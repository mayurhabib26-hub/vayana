import { useCallback, useMemo } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import type { FilterState, SortOption } from '../types/product';

export function useProductFilters() {
  const { slug: routeCollectionSlug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const filters = useMemo<FilterState>(() => {
    const paramCollection = searchParams.get('collection');
    return {
      fabric: searchParams.get('fabric') || 'All',
      color: searchParams.get('color') || 'All',
      occasion: searchParams.get('occasion') || 'All',
      collection: routeCollectionSlug || paramCollection || 'all',
      priceRange: searchParams.get('price') || 'all',
      sort: (searchParams.get('sort') as SortOption) || 'featured',
      query: searchParams.get('q') || '',
    };
  }, [searchParams, routeCollectionSlug]);

  const updateFilter = useCallback(
    (key: keyof FilterState, value: string) => {
      if (key === 'collection') {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete('collection');
        const queryString = nextParams.toString();
        if (value === 'all') {
          navigate(`/collections${queryString ? `?${queryString}` : ''}`);
        } else {
          navigate(`/collections/${value}${queryString ? `?${queryString}` : ''}`);
        }
        return;
      }

      const next = new URLSearchParams(searchParams);
      const paramMap: Record<Exclude<keyof FilterState, 'collection'>, string> = {
        fabric: 'fabric',
        color: 'color',
        occasion: 'occasion',
        priceRange: 'price',
        sort: 'sort',
        query: 'q',
      };
      const defaultMap: Record<Exclude<keyof FilterState, 'collection'>, string> = {
        fabric: 'All',
        color: 'All',
        occasion: 'All',
        priceRange: 'all',
        sort: 'featured',
        query: '',
      };

      const paramName = paramMap[key];
      if (!value || value === defaultMap[key]) {
        next.delete(paramName);
      } else {
        next.set(paramName, value);
      }
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams, navigate]
  );

  const clearFilters = useCallback(() => {
    if (routeCollectionSlug) {
      navigate('/collections');
    } else {
      setSearchParams(new URLSearchParams(), { replace: true });
    }
  }, [routeCollectionSlug, navigate, setSearchParams]);

  const filteredProducts = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (filters.collection !== 'all' && p.collectionSlug !== filters.collection) {
        return false;
      }
      if (filters.fabric !== 'All' && p.fabric !== filters.fabric) {
        return false;
      }
      if (filters.color !== 'All' && p.color !== filters.color) {
        return false;
      }
      if (filters.occasion !== 'All' && !p.occasion.includes(filters.occasion)) {
        return false;
      }
      if (filters.priceRange === 'under-2500' && p.price >= 2500) {
        return false;
      }
      if (filters.priceRange === '2500-4000' && (p.price < 2500 || p.price > 4000)) {
        return false;
      }
      if (filters.priceRange === 'above-4000' && p.price <= 4000) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.productCode.toLowerCase().includes(q) &&
        !p.fabric.toLowerCase().includes(q) &&
        !p.color.toLowerCase().includes(q) &&
        !p.collection.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sort) {
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
    }
    return sorted;
  }, [filters]);

  const activeFilterChips = useMemo(() => {
    const chips: { key: keyof FilterState; label: string }[] = [];
    if (filters.collection !== 'all') {
      chips.push({
        key: 'collection',
        label: filters.collection.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      });
    }
    if (filters.fabric !== 'All') chips.push({ key: 'fabric', label: `Fabric: ${filters.fabric}` });
    if (filters.color !== 'All') chips.push({ key: 'color', label: `Colour: ${filters.color}` });
    if (filters.occasion !== 'All') chips.push({ key: 'occasion', label: filters.occasion });
    if (filters.priceRange !== 'all') {
      const priceLabel =
        filters.priceRange === 'under-2500'
          ? 'Under ₹2,500'
          : filters.priceRange === '2500-4000'
          ? '₹2,500 – ₹4,000'
          : 'Above ₹4,000';
      chips.push({ key: 'priceRange', label: priceLabel });
    }
    if (filters.query) chips.push({ key: 'query', label: `Search: "${filters.query}"` });
    return chips;
  }, [filters]);

  return {
    filters,
    updateFilter,
    clearFilters,
    filteredProducts,
    activeFilterChips,
  };
}
