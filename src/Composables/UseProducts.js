import { ref } from "vue";

export function useProducts(){
    const products=ref([]);
        const loading=ref(false);
        const error=ref("");

    async function fetchByCategory(category) {
        loading.value=true
        error.value=null
        try{
            const response=await fetch(`https://fakestoreapi.com/products/category/${category}`)
            const data=await response.json();
            products.value=data;

        } catch (err) {
            error.value = 'Failed to load products';
        } finally {
            loading.value = false;
        }
        
    }

    async function fetchAllProducts(){
        loading.value=true
        error.value=null

        try{
            const [mens,womens]=await Promise.all([
                fetch("https://fakestoreapi.com/products/category/men's clothing").then(r => r.json()),
                fetch("https://fakestoreapi.com/products/category/women's clothing").then(r => r.json())
            ])
            products.value=[...mens,...womens]
        } catch (err) {
            error.value = 'Failed to load products';
        } finally {
            loading.value = false;
        }

    }

    return { products, loading, error, fetchByCategory, fetchAllProducts }
}