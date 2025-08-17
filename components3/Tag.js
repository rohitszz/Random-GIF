import React from 'react'
import {  useEffect, useState } from 'react';
import ClipLoader from  "react-spinners/ClipLoader"



const Tag = () => {
    
    const API_KEY = process.env.REACT_APP_GIPHY_API_KEY; 
    const [tag, setTag] =useState("tom and jerry");
    const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
    const [img,setImg] = useState();
    const [spinner, setSpinner] = useState(false);
    const spin = useState("https://media.tenor.com/tEBoZu1ISJ8AAAAC/spinning-loading.gif");
       async function imgGenerator(){
  
          try{
              setSpinner(true);
              const res = await fetch(url);
              const data = await res.json();
              const gif = data.data.images.downsized_large.url; 
              setImg(gif);
              setSpinner(false);
          }
          catch (error){
              console.log("bug");
          }
          
      }
  
    useEffect(() => {
      imgGenerator();
    }, []);
  
    return (
      <div>
          <div className='flex justify-center items-center text-black text-[1.5rem] font-bold mt-[1.1rem] underline'>
             {tag}
          </div>
          <div className='flex justify-center items-center'> {spinner==true ? <ClipLoader className='mt-[4rem]'/>:<img src={img} className='mt-[1rem] px-[8rem]'></img> }</div>
          <div className='flex items-center justify-center mt-[1.5rem] '><input className='h-[2.5rem] w-[35rem] rounded-[1rem] flex items-center justify-center text-center ' value={ tag } onChange={ (e) => setTag(e.target.value) }/> </div>
          <button onClick={imgGenerator} className='mb-[1.5rem]  bg-[#d1f5d1] text-black flex items-center justify-center mx-auto mt-[1.5rem] border-2 w-[35rem] h-[2.5rem] rounded-3xl font-bold'>Generate</button>
      </div>
  );
}

export default Tag
