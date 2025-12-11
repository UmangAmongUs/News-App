import React, { useEffect, useState } from 'react'
import Wrapper from '../components/Wrapper'
import NewsCard from './NewsCard'
import api from '../config/axios'
import { useNewsContext } from '../context/NewsContext'
import Loader from '../components/Loader'

const New = ({classname}) => {

  const {news , setNews , fetchNews , loading} = useNewsContext()

  const [currentPage , setCurrentPage] = useState(1)
  const cardPerPage = 8

  const indexOfLastCard = currentPage * cardPerPage
  const indexOfFirstCard = indexOfLastCard - cardPerPage
  const currentCard =news.slice(indexOfFirstCard,indexOfLastCard) 

  const totalPages = Math.ceil(news.length/cardPerPage)

  useEffect(()=>{
    (async ()=>{
      const data = await fetchNews()
      // console.log(data)
      setNews(data.articles)
    })()
  },[])

  if(loading) return<Loader/>

  return (
    <div>
      <Wrapper>
        <div className={`grid grid-cols-4 gap-5 ${classname}`}>
          {currentCard.map((newsDetails,index)=>{
            if(!newsDetails.urlToImage){
              return null
            }
            return (
              <NewsCard key={index} details={newsDetails}/>
            )
            
          })}
        </div>
      </Wrapper>

      <div className="flex items-center justify-center mt-6 gap-2">
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          className={`px-4 py-2 rounded-md border 
            ${currentPage === 1
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-gray-800 hover:bg-gray-700 text-white"}
          `}>
          Prev
        </button>
      {Array.from({ length: totalPages }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => setCurrentPage(idx + 1)}
          className={`px-3 py-2 rounded-md border 
            ${currentPage === idx + 1
              ? "bg-blue-600 text-white border-blue-700"
              : "bg-gray-800 text-white hover:bg-gray-700"
            }
          `}>
          {idx + 1}
        </button>
      ))}

      <button 
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(prev => prev + 1)}
        className={`px-4 py-2 rounded-md border
          ${currentPage===totalPages
            ?"bg-gray-700 text-gray-400 cursor-not-allowed"
            :"bg-gray-800 hover:bg-gray-700 text-white"
          }`}>
          Next
      </button>
      </div>
     
    </div> 
  )
}

export default New
