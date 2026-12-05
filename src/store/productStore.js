import {create} from "zustand";
import axios from "axios";
export const useProductStore = create((set) => ({
  products: [],
  topRatedProducts: [],
  categoriesList: [],
  topProducts: [],
  oneProduct : {},
    isLoading: false,
    isError: false,

  getTopRatedProducts: async () => {
    try{
        set({ isLoading: true});
        const res = await axios.get("https://dummyjson.com/products?limit=4&skip=0&sortBy=rating&order=desc");
        set({ topRatedProducts: res.data.products, isLoading: false });
    }catch(error){
        set({ isError: true, isLoading: false });
        console.error("Error fetching top rated products:", error);
    }
  },
  getAllCategories: async () =>{
    try {
        set({isLoading: true})
        const res = await axios.get('https://dummyjson.com/products/categories')
        set({categoriesList: res?.data , isLoading: false , isError: false})
    } catch (error) {
        set({ isError: true, isLoading: false });
        console.error("Error fetching top rated products:", error);
    }
  },
  getTopProducts: async () => {
    try {
        set({isLoading: true})
        const res = await axios.get("https://dummyjson.com/products?limit=8&skip=0&sortBy=rating&order=desc")
        set({topProducts: res?.data?.products, isLoading: false})
    } catch (error) {
        set({ isError: true, isLoading: false });
        console.error("Error fetching top rated products:", error);
    } 
  },
  getAllProducts: async ({category = "" , sort = "" , search = "" , limit = 0 } = {}) => {
    try {
        const BASE_URL = 'https://dummyjson.com/products'
        let ENDPOINT = ''

        set({isLoading: true})
        if(category && category != 'All Categories'){
            console.log('category url')
            ENDPOINT = `${BASE_URL}/category/${category}`
        }else if(search.trim()){
            console.log('search url')
            ENDPOINT = `${BASE_URL}/search`
        }
        else{
            console.log('normal url')
            ENDPOINT = BASE_URL
        }
        const [sortBy , order] = sort ? sort.split('-') : ['' , '']
        const res = await axios.get(ENDPOINT, {
            params: {
                limit: limit,
                sortBy: sortBy,
                order: order,
                ...(search.trim() && {q : search.trim()})
            }
        })
        // const res = await axios.get('https://dummyjson.com/products?limit=0')
        set({products: res?.data?.products ,isLoading: false, isError: false})
        return res?.data?.products
    } catch (error) {
        set({ isError: true, isLoading: false });
        console.error("Error fetching top rated products:", error);
    }
  },
  getOneProduct: async (payload) => {
    try {
        set({isLoading : true})
        const res = await axios.get(`https://dummyjson.com/products/${payload}`)
        set({oneProduct: res?.data , isError: false})
        return res?.data
    } catch (error) {
        set({ isError: true});
        console.error("Error fetching top rated products:", error);
    }finally{
        set({isLoading: false})
    }
  }
}));