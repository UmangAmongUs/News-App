import React from 'react'
import Wrapper from './Wrapper'
import { useNewsContext } from '../context/NewsContext'

const Category = ({classname}) => {

    const category = ['business','entertainment','general','health','science','sports','technology']

    const {news , setNews , fetchNews} = useNewsContext()

    const handleClick = async (e) => {
        const cat = e.target.value
        const data = await fetchNews(`/everything?q=${cat}`)
        setNews(data.articles)
    }

  return (
    <div className={`${classname} `}>
                <Wrapper>
            <div className={`max-w-full w-fit m-auto flex overflow-x-auto px-4 gap-4 scrollbar-none`}>
                {
                category.map((item,index)=>{
                    return(
                        <button onClick={handleClick} key={index} value={item} className='btn btn-primary flex'>{item}</button>
                    )
                })
            }
            </div>
        </Wrapper>
    </div>
  )
}

export default Category
