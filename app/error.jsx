"use client";

export default function Error({ error, reset }) {
  return (
    <>
      <h1>შეცდომა</h1>
      <p>{error.message}</p>
      <button onClick={() => reset()}>სცადე თავიდან</button>
    </>
  );
}
