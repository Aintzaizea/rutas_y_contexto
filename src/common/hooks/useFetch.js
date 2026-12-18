import {useState } from "react"

export const useFetch = () => {
    const [data, setData] = useState(null)
    const [isError, setIsError] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const get = async () => {
        setIsLoading(true)
        setIsError(false)

        try {
            
            const response = await fetch(`${import.meta.env.VITE_URL_BASE}/productos`,

                {
                    credentials: "include",
                    method: "GET"
                })
            if (!response.ok) {
                console.log(response);
                
                throw new Error(`Error al cargar los productos: ${response.status}`)
                
            }

            const products = await response.json()
            console.log(products);
            
                        
            setData(products)
            
        } catch (error) {
            console.error(error)
            setIsError(true)
        } finally {
            setIsLoading(false)
        }
    }

    return {
        get,
        data,
        isError,
        isLoading
    }
}
