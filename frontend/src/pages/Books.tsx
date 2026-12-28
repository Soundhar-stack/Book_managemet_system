import { useGetBookQuery } from "../redux/bookApi";

export function Book(){
    const{data,isLoading,isError}=useGetBookQuery();
     console.log(data)
     if (isLoading) {
        return <div>Loading books...</div>;
    }
    if (isError || !data) {
        return <div>Failed to fetch books from server.</div>;
    }

    return(
        <>
        
        {data?.map((u)=>{
            console.log(data)
            return <div key={u.id}>
                <h1>{u.name}</h1>
            </div>
        })}
        </>
    )
}   