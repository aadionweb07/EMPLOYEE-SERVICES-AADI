function StatusBadge({ status }) {

    let badgeClass =
        "bg-secondary";

    if (status === "APPROVED")
        badgeClass = "bg-success";

    if (status === "REJECTED")
        badgeClass = "bg-danger";

    if (status === "PENDING")
        badgeClass = "bg-warning";

    return (

        <span
            className={`badge ${badgeClass}`}
        >
            {status}
        </span>
    );
}

export default StatusBadge;