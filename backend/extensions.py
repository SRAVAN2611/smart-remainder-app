from flask_jwt_extended import JWTManager
from flask_socketio import SocketIO

jwt = JWTManager()

# Threading mode keeps local development simple on Windows and avoids
# introducing eventlet/gevent requirements for this project.
socketio = SocketIO(async_mode="threading", cors_allowed_origins="*")
