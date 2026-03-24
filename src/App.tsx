import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTodo } from './store/todo'

type FormData = {
    name: string
    age: string
    avatar: string
}

const App = () => {
    const { register, handleSubmit, reset, setValue } = useForm<FormData>()

    const { users, getData, deleteUser, addUser, editUser } = useTodo()

    const [idx, setIdx] = useState<number | null>(null)

    useEffect(() => {
        getData()
    }, [getData])

    const onSubmit = (data: FormData) => {
        if (!idx) {
            addUser({
                id: Date.now(),
                name: data.name,
                avatar: data.avatar,
                status: false
            })
        } else {
            editUser({
                id: idx,
                status: false,
                ...data
            })
            setIdx(null)
        }
        reset()
    }

    const handleEdit = (el: any) => {
        setIdx(el.id)
        setValue("name", el.name)
        setValue("age", el.age)
        setValue("avatar", el.avatar)
    }

    return (
        <div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" {...register("name")} placeholder='name...' />
                <input type="text" {...register("age")} placeholder='age...' />
                <input type="text" {...register("avatar")} placeholder='avatar url...' />
                <button type='submit'>Save</button>
            </form>

            <div className='w-[80%] m-auto rounded gap-4 bg-gray-200 p-3 flex flex-wrap justify-around'>
                {
                    users.map((el: any) => {
                        return (
                            <div className='w-[300px] bg-white rounded p-3' key={el.id}>
                                <p className='text-[18px]'>name: {el.name}</p>
                                <img src={el.avatar} className='rounded-full w-[100%] h-[200px] object-cover' alt="" />
                                <p className='text-[16px]'>{el.status ? "true" : "false"}</p>

                                <button onClick={() => deleteUser(el.id)} className='text-red-500'>Delete</button>
                                <button onClick={() => handleEdit(el)} className='text-blue-500 ml-3'>Edit</button>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}

export default App