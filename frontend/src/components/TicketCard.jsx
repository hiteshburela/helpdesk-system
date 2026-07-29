function TicketCard({ ticket }) {
  return (
<div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "5px"
      }}
>
<h3>{ticket.issue_title}</h3>
 
      <p><strong>Employee:</strong> {ticket.employee_name}</p>
 
      <p><strong>Description:</strong> {ticket.issue_description}</p>
 
      <p><strong>Priority:</strong> {ticket.priority}</p>
 
      <p><strong>Status:</strong> {ticket.status}</p>
</div>
  );
}
 
export default TicketCard;
