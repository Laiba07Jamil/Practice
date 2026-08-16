export const Button = () =>{
    const handleclick = () => {
        alert("Button clicked");
    }

    return <button onClick={handleclick}>
        Click me
    </button>
}