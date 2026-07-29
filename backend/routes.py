from flask import jsonify, request
from db import get_connection

def register_routes(app):

    @app.route("/")
    def home():
        return jsonify({"message": "IT Help Desk Backend Running"})

    @app.route("/tickets", methods=["GET"])
    def get_tickets():

        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("SELECT * FROM tickets ORDER BY ticket_id")

        rows = cursor.fetchall()

        tickets = []

        for row in rows:

            tickets.append({

                "ticket_id": row[0],
                "employee_name": row[1],
                "issue_title": row[2],
                "issue_description": row[3],
                "priority": row[4],
                "status": row[5]

            })

        cursor.close()
        conn.close()

        return jsonify(tickets)

    @app.route("/tickets", methods=["POST"])
    def create_ticket():

        data = request.json

        conn = get_connection()

        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO tickets
            (employee_name, issue_title, issue_description, priority, status)
            VALUES (%s,%s,%s,%s,%s)
            """,
            (
                data["employee_name"],
                data["issue_title"],
                data["issue_description"],
                data["priority"],
                "Open"
            )
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({"message":"Ticket Created Successfully"})
