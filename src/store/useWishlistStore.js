

import { create } from "zustand";

function getInitialItem(){
    const getData = localStorage.getItem("wishlist")
    return getData ? JSON.parse(getData) : []
}

export const useWishListStore = create((set) => ({
    wishLists : getInitialItem(),
    addWishList: (payload) => {
        set((state) => {
            const updatedState = [...state.wishLists, payload]
            localStorage.setItem("wishlist", JSON.stringify(updatedState))
            return {wishLists : updatedState}
        })
    },
    removeWishList: (payload) => {
        set((state) => {
            const filterState = state.wishLists.filter((list) => list?.id != payload)
            localStorage.setItem("wishlist" , JSON.stringify(filterState))
            return {wishLists : filterState}
        })
    }
}))