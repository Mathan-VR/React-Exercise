import React, { useState,useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import PhotoFile from "./PhotoFile.json";

function ListPhoto() {

    const [photo, setPhoto ] = useState(PhotoFile);
    const [ loading, setLoading ] = useState(true);
    const [ err, setErr] = useState("");


    



  return (
    <>
    <div>ListPhoto</div>

        <div className='container row'>
            {

                photo.GirlImages.map((e,index)=>(
                 
                    <div className='col-md-3' key={index}>

                        <img className='object-fit-cover' src={e["image-url"]} alt={e["description"]} height={200} width={200} />
                        <p>{e["description"]}</p>


                    </div>
                ))
            }
       
        </div>
    </>
  )
}

export default ListPhoto;