import { useForm, type SubmitHandler } from "react-hook-form"
import React, { useState } from 'react'

type Inputs = {
  id: number
  name: string
  age: number
}

const App = () => {

  const [data, setData] = useState<Inputs[]>([
    { id: 2, name: "Idiboy", age: 21 },
    { id: 1, name: "Idiboy", age: 21 },
  ])

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Inputs>()

  const onSubmit:
    <Inputs> = (value) => {
      setData((prev) => [
        { id: Date.now(), ...value },
        ...prev
      ])
    }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name", { required: true })} placeholder="Name" />
        {errors.name && <span>Name is required</span>}

        <input
          type="number"
          {...register("age", { required: true })}
          placeholder="Age"
        />
        {errors.age && <span>Age is required</span>}

        <input type="submit" />
      </form>

      <div style={{ border: '1px' , borderColor:'gray'}}>
        {
          data.map((e) => (
            <div key={e.id}>
              <p>{e.name} - {e.age}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default App