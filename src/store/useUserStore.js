import { create } from "zustand";

function getUser(){
    const data = localStorage.getItem("userDtls")
    return JSON.parse(data) || null
}
export const useUserStore = create((set) => ({
    user: getUser(),
    addUser: (payload) => {
        set((state) => {
            localStorage.setItem("userDtls" , JSON.stringify(payload))
            return {user: payload}
        })
        
    },
    updateUser: (payload) => {
        set((state) => {
            const updateState = {...state.user , ...payload}
            console.log(updateState)
            localStorage.setItem("userDtls" , JSON.stringify(updateState))
            return {user : updateState}
        })
    }
}))