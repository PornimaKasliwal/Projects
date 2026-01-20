import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Bolg = () => {
    const [allBlogs, setAllBlogs] = useState([])
    const [title, setTitle] = useState("")
    const [desc, setDesc] = useState("")
    const [hero, setHero] = useState("")
    const URL = "http://localhost:5000/articles/"
    const createBolg = async () => {
        await axios.post(URL, { title, desc, hero })
        console.log("blog create success")
        readBolg()

    }
    const readBolg = async () => {
        const { data } = await axios.get(URL)
        setAllBlogs(data)

    }
    const updateBolg = async () => {
        await axios.patch(URL + "1", { title, desc, hero })
        console.log("update success")

    }
    const deleteBolg = async () => {
        await axios.delete(URL + "1")
        console.log("delete succcess")

    }

    useEffect(() => { readBolg() }, [])
    return <>
        <input onChange={e => setTitle(e.target.value)} type="text" placeholder='Enter Title' />
        <textarea onChange={e => setDesc(e.target.value)} placeholder='Enter desc'></textarea>
        <input onChange={e => setHero(e.target.value)} type="text" placeholder='Enter Hero Image URL' />
        <button onClick={createBolg}>Add blog</button>
        <table className='table'>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Desc</th>
                    <th>Hero</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    allBlogs.map(item => <tr>
                        <td>{item.id}</td>
                        <td>{item.desc}</td>
                        <td>{item.Hero}</td>
                        <td>{item.Aactions}</td>
                        <td>

                            <button>edit</button>
                            <button onClick={e => deleteBolg(item.id)}>remove</button>
                        </td>
                        <img src={item.hore} alt="" />
                    </tr>


                    )
                }
            </tbody>
        </table>

    </>
}

export default Bolg