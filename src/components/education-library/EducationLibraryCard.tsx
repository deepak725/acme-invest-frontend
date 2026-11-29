import React from 'react'
import { Link } from 'react-router-dom'

const EducationLibraryCard: React.FC<{ valProp: any, keyProp: number }> = ({ keyProp, valProp }) => {
  return (
    <div className="col edcl" key={keyProp}>
      <div className="post-item   edcl-post">
        <div className="post-inner ">
          <div className='d-flex my-4 justify-content-between align-items-center  w-100'>
            <div className=" edcl-thumbnail  ">
              <img src={`${valProp.url}`} alt={`${valProp.imgAlt}`} />
            </div>
            <div className='border rounded-4 p-2 mx-4 d-flex justify-content-center align-items-center align-self-end' style={{background:"rgba(255, 208, 62, 0.2)"}}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock mx-2" viewBox="0 0 16 16">
                <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
              </svg>
              <span>{valProp.read_minutes ?? 5} min. Read</span>
            </div>
          </div>
          <div className="post-content ">
            <Link to={valProp.slug}>
              <h4>{valProp.title}</h4>
            </Link>
            <p style={{ "textAlign": "left", "color": "#0D0F17" }}>{valProp.description}</p>
          </div>
          <div className='post-footer'>
            <Link to={valProp.slug} className="lab-btn-text">
              <p className='lab-btn-label'>Read More</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EducationLibraryCard