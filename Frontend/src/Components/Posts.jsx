import React, { useEffect, useState } from 'react'
import { useEffectEvent } from 'react'
import axios from 'axios'

function Posts() {

    const [posts, setPosts] = useState([])


    async function getPosts() {

        const response = await axios.get("http://localhost:3000/posts").then((res) => {
            setPosts(res.data.post)


        })

    }

    useEffect(() => {

        getPosts()

    }, [])





    return (
        <>

            {posts.map((post) => {
                return (
                    <div className='container'>

                        <div className="card mb-3" style={{ maxWidth: "540px" }}>
                            <div className="row g-0">
                                <div className="col-md-4">
                                    <img
                                        src={post.image}
                                        className="img-fluid rounded-start"
                                        alt="card"
                                    />
                                </div>
                                <div className="col-md-8">
                                    <div className="card-body">
                                        <h5 className="card-title">{post.caption}</h5>

                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                )
            })}
        </>

    )
}

export default Posts
