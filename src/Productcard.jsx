function Productcard(props){
return(
    <div>
        <h3>Name:{props.name}</h3>
        <p>Price:{props.price}</p>
        <p>Stock:{props.stock === "In Stock" ? "Available" : "Not Available"}</p>
    </div>
)
}
export default Productcard;