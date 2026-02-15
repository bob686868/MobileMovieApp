import { useEffect, useState } from "react";

export function useFetch  ({fetcherFunction,autoFetch} ){
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const fetchData=async (query)=>{
    try {

      setIsLoading(true)
      let res=await fetcherFunction(query)
      // console.log(JSON.stringify(res[0],null,2))

      setData(res)
      setError(false)
    } catch (error) {
      setError(true)
      console.error(error.message)
    }
    finally{
      setIsLoading(false)
    }
  }
  useEffect(()=>{

    if(autoFetch){
      fetchData()
    }
  },[])
   return [data,isLoading,error,fetchData,setData]
};


