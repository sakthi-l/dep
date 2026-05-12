function UserCard({name,role}) {
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
    <h2>Name: {name}</h2>
    <p>Role: {role}</p>
    </div>
  );
}
export default UserCard;