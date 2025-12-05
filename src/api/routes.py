
import os
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS

from werkzeug.security import generate_password_hash, check_password_hash

from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta

api = Blueprint('api', __name__)

CORS(api)

@api.route('/signup', methods=['POST'])
def signup():
    """ Crea un nuevo usuario en la base de datos """
    body = request.get_json()

    if not body:
        return jsonify({"error": "El cuerpo de la solicitud no puede estar vacío"}), 400
    
    email = body.get('email', None)
    password = body.get('password', None)

    if not email or not password:
        return jsonify({"error": "El correo y la contraseña son obligatorios"}), 400

    user = User.query.filter_by(email=email).first()
    if user:
        return jsonify({"error": "El usuario ya existe"}), 409 

    password_hash = generate_password_hash(password)

    new_user = User(email=email, password=password_hash, is_active=True)
    
    try:
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message": "Usuario creado exitosamente"}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Ocurrió un error al crear el usuario: {str(e)}"}), 500

@api.route('/token', methods=['POST'])
def login():
    body = request.get_json()

    if not body:
        return jsonify({"error": "El cuerpo de la solicitud no puede estar vacío"}), 400

    email = body.get('email', None)
    password = body.get('password', None)

    if not email or not password:
        return jsonify({"error": "El correo y la contraseña son obligatorios"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Credenciales inválidas"}), 401 
    
    if not user.is_active:
        return jsonify({"error": "El usuario no está activo"}), 403 

    expires = timedelta(hours=1)
    access_token = create_access_token(identity=user.id, expires_delta=expires)

    return jsonify({ "token": access_token, "user_id": user.id }), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def get_private_data():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if not user:
        return jsonify({"error": "Usuario no encontrado"}), 404

    return jsonify({ 
        "message": "Has accedido a una ruta privada",
        "user_data": user.serialize() 
    }), 200


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }
    return jsonify(response_body), 200