export default function ResultBox({ data }) {
  return (
    <div className="result-box">
      <p><b>Email:</b> {data.email}</p>
      <p><b>Full Name:</b> {data.fullName}</p>
      <p><b>Address:</b> {data.address}</p>
      {data.address2 && <p><b>Address 2:</b> {data.address2}</p>}
      <p><b>City:</b> {data.city}</p>
      <p><b>Province:</b> {data.province}</p>
      <p><b>Postal Code:</b> {data.postal}</p>
    </div>
  );
}

