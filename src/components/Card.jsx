import React from 'react'

export const Card = ({id, author, photo}) => {
  return (
    <section> 
        <h2 className="text-capitalize">#{id} - By {author}</h2>

        <div>
            <img src={photo} alt={author} style={{maxWidth: '100%', maxHeight: '200px', objectFit: 'cover'}}/>
        </div>
    </section>
  )
}