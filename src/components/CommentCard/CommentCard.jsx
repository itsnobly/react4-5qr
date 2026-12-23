import './CommentCard.css';
export default function CommentCard({ data }) {
  return (
    <div className="card">
      <h2 className="card-title">{data.name}</h2>
      <span className="card-email">{data.email}</span>
      <p className="card-body">{data.body}</p>
    </div>
  );
}
