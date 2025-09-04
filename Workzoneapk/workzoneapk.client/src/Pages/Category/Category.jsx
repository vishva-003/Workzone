import React from 'react'
import './Category.css'

const Category = () => {
  return (
    <div className='cat-con'>
      <div href='/Bulding' className="build">
              <a href='/Building'>Building construction</a>
      </div>
     
           <div href='/web' className="Web">
         <a href='/Web'>Web Developers</a>
      </div>

          <div href='/Landscape' className="Land">
              <a href='/Landscape'>Landscape</a>
      </div>


    </div>
  )
}

export default Category