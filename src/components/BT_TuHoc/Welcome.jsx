function Welcome() {
  const name = "React Learner";
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div>
      <h2>Xin chào, {name} 👋</h2>
      <p>Bây giờ là: {currentTime}</p>
    </div>
  );
}

export default Welcome;
