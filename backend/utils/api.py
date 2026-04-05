from flask import jsonify
from flask_jwt_extended.exceptions import JWTExtendedException
from werkzeug.exceptions import HTTPException


def api_response(success, message, data=None, status_code=200):
    return jsonify(
        {
            "success": success,
            "message": message,
            "data": data or {},
        }
    ), status_code


def success_response(message, data=None, status_code=200):
    return api_response(True, message, data=data, status_code=status_code)


def error_response(message, errors=None, status_code=400):
    data = {}
    if errors:
        data["errors"] = errors
    return api_response(False, message, data=data, status_code=status_code)


def register_error_handlers(app):
    @app.errorhandler(404)
    def handle_not_found(_error):
        return error_response("The requested resource was not found.", status_code=404)

    @app.errorhandler(JWTExtendedException)
    def handle_jwt_error(error):
        return error_response(str(error), status_code=401)

    @app.errorhandler(HTTPException)
    def handle_http_exception(error):
        return error_response(error.description, status_code=error.code or 500)

    @app.errorhandler(Exception)
    def handle_unexpected_error(error):
        app.logger.exception("Unhandled application error: %s", error)
        return error_response("Something went wrong on the server.", status_code=500)
