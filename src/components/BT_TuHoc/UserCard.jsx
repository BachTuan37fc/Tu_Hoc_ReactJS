function UserCard({ name, age }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}>
      <h3>{name}</h3>
      <p>Tuổi: {age}</p>
    </div>
  );
}

export default UserCard;
