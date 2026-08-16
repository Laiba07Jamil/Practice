export const Greet = (loggedIN) =>{
    return <div>
        {loggedIN ? (<h1>Welcome back</h1>) : (<h2>
            please sign in.</h2>)}
    </div>
}