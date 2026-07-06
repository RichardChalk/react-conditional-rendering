export function LoginStatus({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <p className="success">You are logged in.</p>
      ) : (
        <p className="warning">You are not logged in.</p>
      )}
    </div>
  );
}
