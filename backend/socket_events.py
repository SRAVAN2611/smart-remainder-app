from flask_jwt_extended import decode_token
from flask_socketio import disconnect, emit, join_room

from extensions import socketio


@socketio.on("connect")
def handle_socket_connect(auth):
    token = auth.get("token") if isinstance(auth, dict) else None
    if not token:
        disconnect()
        return

    try:
        decoded_token = decode_token(token)
        user_id = decoded_token.get("sub")
    except Exception:
        disconnect()
        return

    if not user_id:
        disconnect()
        return

    join_room(f"user:{user_id}")
    emit(
        "socket:ready",
        {
            "success": True,
            "message": "Realtime reminder channel connected.",
            "data": {"user_id": user_id},
        },
    )
