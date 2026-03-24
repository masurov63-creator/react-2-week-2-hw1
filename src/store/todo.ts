import axios from "axios";
import { create } from 'zustand'


let api = "https://6993e34afade7a9ec0f3a553.mockapi.io/Uesrreaktulrid"



export interface IUser {
    id: string
    avatar: string
    name: string
    status: boolean
}


export interface ITodoStore {
    users: IUser
    getData: () => Promise<void>
    deleteUser: (id: number) => Promise<void>
    addUser: (newUser: IUser) => Promise<void>

}


export const useTodo = create<ITodoStore>((set, get) => ({
    users: [],
    getData: async () => {
        try {
            const { data } = await axios.get<IUser[]>(api)
            set({ users: data })
        } catch (error) {
            console.error(error);
        }
    },

    deleteUser: async (id: number) => {
        try {
            await axios.delete(`${api}/${id}`)
            await get().getData()
        } catch (error) {
            console.error(error);

        }
    },
    addUser: async (newUser: IUser) => {
        try {
            await axios.post(api, newUser)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    editUser: async (editObj: IUser) => {
        try {
            await axios.put(`${api}/${editObj.id}`, editObj)
            get().getData()
        } catch (error) {
            console.error(error);

        }
    }
}))