const API_URL = process.env.API_URL;

export default async function Login() {
  const loginUrlResponse = await fetch(`${API_URL}/auth`);
  const loginUrlData = await loginUrlResponse.json();
  const loginUrl = loginUrlData.url;

  return (
    <h1>
      <a href={loginUrl} className="border p-2">login to spotify</a>
    </h1>
  );
}