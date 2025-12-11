import React from 'react'

const NewsCard = ({details}) => {
  return (
    <div className=' h-100'>
      <div className="card bg-base-200  shadow-sm">
  <figure>
    <img
    className='aspect-video object-contain w-full'
      src={details.urlToImage}
      alt="" />
  </figure>
  <div className="card-body">
    <h2 className="card-title line-clamp-2">{details.title}</h2>
    <p className='line-clamp-3'>{details.description}</p>
    <div className="card-actions justify-center pt-2">
      <button className="btn badge-outline" onClick={()=>{
        window.open(details.url)
      }}>Read More</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default NewsCard
