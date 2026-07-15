function ErrorFallback({error}){
    return(
        <>
        <p>Something went wrong {error.message}</p></>
    )
}
export default ErrorFallback;