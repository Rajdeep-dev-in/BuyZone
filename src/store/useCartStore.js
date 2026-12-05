import { create } from "zustand";
import { useWishListStore } from "./useWishlistStore";

function getInitialItem() {
  const saveCart = localStorage.getItem("cart");
  return saveCart ? JSON.parse(saveCart) : [];
}
export const useCartStore = create((set) => ({
  items: getInitialItem() || [],
  isLoading: false,
  isError: false,
  addCart: (payload) => {
    set((state) => {
      const wishlistStore = useWishListStore.getState()
      const wishlistListExist = wishlistStore.wishLists.find((wishList) => wishList?.id == payload?.id)
      if(wishlistListExist){
        wishlistStore.removeWishList(payload?.id)
      }
      const isExist = state?.items.find((item) => item?.id == payload?.id);
      if (!isExist) {
        const updateState = [...state.items, payload];
        localStorage.setItem("cart", JSON.stringify(updateState));
        return { items: updateState };
      } else {
        const updatedState = state.items.map((item) =>
            item?.id == payload?.id ? { ...item, qty: item.qty + 1 } : item,
          );
        localStorage.setItem("cart", JSON.stringify(updatedState));
          return { items: updatedState };
      }
    });
  },
  incresedQuantity: (payload) => {
    console.log(payload);
    set((state) => {
      const updatedState = state.items.map((item) =>
        item?.id == payload?.id ? { ...item, qty: item.qty + 1 } : item,
      );
      localStorage.setItem("cart", JSON.stringify(updatedState));
      return { items: updatedState };
    });
  },
  dicresedQuantity: (payload) => {
    set((state) => {
      const updateState = state.items.map((item) =>
        item?.id == payload?.id ? { ...item, qty: item.qty - 1 } : item,
      );
      localStorage.setItem("cart", JSON.stringify(updateState));
      return { items: updateState };
    });
  },
  deleteCartItem: (payload) => {
    console.log(payload);
    set((state) => {
      const updatedState = state.items.filter((item) => item?.id != payload);
      console.log(updatedState);
      localStorage.setItem("cart", JSON.stringify(updatedState));
      return { items: updatedState };
    });
  },
  deleteCart: () => {
    set({ items: [] });
    localStorage.removeItem("cart");
  },
}));
