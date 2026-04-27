import React from 'react'
import axios from 'axios'
import { useNavigate } from "react-router";

function CreatePost() {

    const navigate = useNavigate()


    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData).then((res) => {
            navigate("/")
        }).catch((err) => {
            console.log(err)
        })

    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <div className='container bg-primary-subtle p-4'>
                    <div className="mb-3">
                        <input name="image" type="file" className="form-control" id="formGroupExampleInput" accept="image/*" />
                    </div>
                    <div className="mb-3">
                        <input name="caption" type="text" className="form-control" id="formGroupExampleInput2" placeholder="Enter Captions" />
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
            </form>
        </>
    )
}

export default CreatePost
